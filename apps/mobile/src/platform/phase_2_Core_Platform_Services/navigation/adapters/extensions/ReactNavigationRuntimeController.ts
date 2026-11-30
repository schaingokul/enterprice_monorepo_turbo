
import type {
  NavigationRuntimeController,
  NavigationRuntimeUpdateResult,
  NavigationRuntimeUpdateStatus,
} from './NavigationRuntimeController';

import {
  NavigationRuntimeControllerError,
} from './NavigationRuntimeController';

import type {
  NavigationStateRuntimeContext,
  NavigationStateRuntimeSnapshot,
  PreparedNavigationRuntimeUpdate,
} from './NavigationStateRuntimeBridge';

import type {
  ReconcilerNavigationState,
} from './NavigationStateReconciler';

import type {
  ReactNavigationRuntimePort,
} from './ReactNavigationRuntimePort';

/**
 * Internal staged transaction.
 */
interface StagedRuntimeUpdate<
  TState extends ReconcilerNavigationState,
> {
  readonly update: PreparedNavigationRuntimeUpdate<TState>;

  readonly context: NavigationStateRuntimeContext;

  status:
    | 'prepared'
    | 'applying'
    | 'applied'
    | 'restoring';
}

/**
 * React Navigation runtime controller.
 *
 * Responsibilities:
 * - Validate runtime readiness.
 * - Validate configuration versions.
 * - Prevent concurrent runtime transactions.
 * - Stage configuration updates.
 * - Apply staged updates.
 * - Restore previous runtime state.
 * - Release transaction resources.
 *
 * This controller does not directly manipulate React Navigation's
 * private navigation state.
 */
export class ReactNavigationRuntimeController<
  TState extends ReconcilerNavigationState = ReconcilerNavigationState,
> implements NavigationRuntimeController<TState> {

  private readonly stagedUpdates = new Map<
    string,
    StagedRuntimeUpdate<TState>
  >();

  private activeTransactionId?: string;

  constructor(
    private readonly runtime: ReactNavigationRuntimePort<TState>,
  ) {}

  /**
   * Check whether the mounted runtime is ready.
   */
  isReady(): boolean {
    return this.runtime.isReady();
  }

  /**
   * Return the currently acknowledged configuration version.
   */
  getConfigurationVersion(): number | undefined {
    return this.runtime.getConfigurationVersion();
  }

  /**
   * Stage a runtime update.
   *
   * This method must not modify the visible navigation state.
   */
  async prepare(
    update: PreparedNavigationRuntimeUpdate<TState>,
    context: NavigationStateRuntimeContext,
  ): Promise<void> {

    this.assertAvailable(context);

    if (this.stagedUpdates.has(context.transactionId)) {
      throw new NavigationRuntimeControllerError(
        'This transaction has already been prepared.',
        context.transactionId,
      );
    }

    if (this.activeTransactionId !== undefined) {
      throw new NavigationRuntimeControllerError(
        `Another runtime transaction is active: ${this.activeTransactionId}.`,
        context.transactionId,
      );
    }

    this.assertVersion(
      update.previous.configurationVersion,
      this.runtime.getConfigurationVersion(),
      'Previous configuration version does not match the active runtime.',
      context,
    );

    if (
      update.next.configurationVersion <=
      update.previous.configurationVersion
    ) {
      throw new NavigationRuntimeControllerError(
        'Next configuration version must be greater than the previous version.',
        context.transactionId,
      );
    }

    if (
      context.configurationVersion !==
      update.next.configurationVersion
    ) {
      throw new NavigationRuntimeControllerError(
        'Transaction configuration version does not match the prepared update.',
        context.transactionId,
      );
    }

    this.activeTransactionId = context.transactionId;

    try {
      await this.runtime.prepare(update, context);

      this.stagedUpdates.set(context.transactionId, {
        update,
        context,
        status: 'prepared',
      });
    } catch (error) {
      this.activeTransactionId = undefined;

      throw new NavigationRuntimeControllerError(
        `Failed to stage the runtime update: ${this.getErrorMessage(error)}`,
        context.transactionId,
        error,
      );
    }
  }

  /**
   * Apply a previously prepared runtime update.
   */
  async apply(
    update: PreparedNavigationRuntimeUpdate<TState>,
    context: NavigationStateRuntimeContext,
  ): Promise<NavigationRuntimeUpdateResult> {

    const staged = this.getStagedUpdate(context);

    this.assertSameUpdate(
      staged.update,
      update,
      context,
    );

    if (staged.status === 'applied') {
      return this.createResult(
        'applied',
        staged,
      );
    }

    if (staged.status !== 'prepared') {
      throw new NavigationRuntimeControllerError(
        `Cannot apply a transaction in status "${staged.status}".`,
        context.transactionId,
      );
    }

    this.assertAvailable(context);

    staged.status = 'applying';

    try {
      await this.runtime.apply(
        staged.update,
        staged.context,
      );

      this.assertVersion(
        staged.update.next.configurationVersion,
        this.runtime.getConfigurationVersion(),
        'Renderer did not acknowledge the requested configuration version.',
        context,
      );

      staged.status = 'applied';

      return this.createResult(
        'applied',
        staged,
      );
    } catch (error) {
      /**
       * Keep the transaction staged.
       *
       * The runtime may have partially applied the update.
       * The transaction manager must be allowed to attempt rollback.
       */
      staged.status = 'applying';

      throw new NavigationRuntimeControllerError(
        `Failed to apply the runtime update: ${this.getErrorMessage(error)}`,
        context.transactionId,
        error,
      );
    }
  }

  /**
   * Restore the previous runtime snapshot.
   */
  async restore(
    previous: NavigationStateRuntimeSnapshot<TState>,
    context: NavigationStateRuntimeContext,
  ): Promise<NavigationRuntimeUpdateResult> {

    const staged = this.getStagedUpdate(context);

    this.assertSameSnapshot(
      staged.update.previous,
      previous,
      context,
    );

    /**
     * If the transaction was only prepared, no visible state
     * was changed. We can release it without calling restore().
     */
    if (staged.status === 'prepared') {
      const result = this.createResult(
        'restored',
        staged,
      );

      this.releaseTransaction(context.transactionId);

      return result;
    }

    if (
      staged.status !== 'applied' &&
      staged.status !== 'applying'
    ) {
      throw new NavigationRuntimeControllerError(
        `Cannot restore a transaction in status "${staged.status}".`,
        context.transactionId,
      );
    }

    this.assertAvailable(context);

    staged.status = 'restoring';

    try {
      await this.runtime.restore(
        previous,
        staged.context,
      );

      this.assertVersion(
        previous.configurationVersion,
        this.runtime.getConfigurationVersion(),
        'Renderer did not acknowledge the restored configuration version.',
        context,
      );

      const result = this.createResult(
        'restored',
        staged,
      );

      this.releaseTransaction(context.transactionId);

      return result;
    } catch (error) {
      /**
       * Keep the transaction staged so restoration can be retried.
       */
      staged.status = 'applying';

      throw new NavigationRuntimeControllerError(
        `Failed to restore the previous runtime state: ${this.getErrorMessage(error)}`,
        context.transactionId,
        error,
      );
    }
  }

  /**
   * Finalize a successfully applied transaction.
   *
   * Call only after the outer configuration transaction commits.
   */
  finalize(transactionId: string): void {

    const staged = this.stagedUpdates.get(transactionId);

    if (!staged) {
      throw new NavigationRuntimeControllerError(
        'No staged transaction exists to finalize.',
        transactionId,
      );
    }

    if (staged.status !== 'applied') {
      throw new NavigationRuntimeControllerError(
        `Cannot finalize a transaction in status "${staged.status}".`,
        transactionId,
      );
    }

    this.releaseTransaction(transactionId);
  }

  /**
   * Check whether a transaction is currently staged.
   */
  hasStagedUpdate(transactionId: string): boolean {
    return this.stagedUpdates.has(transactionId);
  }

  /**
   * Get the active transaction ID.
   */
  getActiveTransactionId(): string | undefined {
    return this.activeTransactionId;
  }

  /**
   * Retrieve and validate a staged transaction.
   */
  private getStagedUpdate(
    context: NavigationStateRuntimeContext,
  ): StagedRuntimeUpdate<TState> {

    const staged = this.stagedUpdates.get(
      context.transactionId,
    );

    if (!staged) {
      throw new NavigationRuntimeControllerError(
        'No prepared runtime update exists for this transaction.',
        context.transactionId,
      );
    }

    if (
      staged.context.configurationVersion !==
      context.configurationVersion
    ) {
      throw new NavigationRuntimeControllerError(
        'Transaction configuration version mismatch.',
        context.transactionId,
      );
    }

    if (this.activeTransactionId !== context.transactionId) {
      throw new NavigationRuntimeControllerError(
        'Transaction does not own the active runtime update.',
        context.transactionId,
      );
    }

    return staged;
  }

  /**
   * Verify that the supplied update matches the staged update.
   */
  private assertSameUpdate(
    staged: PreparedNavigationRuntimeUpdate<TState>,
    supplied: PreparedNavigationRuntimeUpdate<TState>,
    context: NavigationStateRuntimeContext,
  ): void {

    if (
      staged.previous.state !== supplied.previous.state ||
      staged.next.state !== supplied.next.state ||
      staged.previous.configurationVersion !==
        supplied.previous.configurationVersion ||
      staged.next.configurationVersion !==
        supplied.next.configurationVersion
    ) {
      throw new NavigationRuntimeControllerError(
        'Supplied update does not match the staged transaction.',
        context.transactionId,
      );
    }
  }

  /**
   * Verify that the supplied snapshot matches the staged snapshot.
   */
  private assertSameSnapshot(
    staged: NavigationStateRuntimeSnapshot<TState>,
    supplied: NavigationStateRuntimeSnapshot<TState>,
    context: NavigationStateRuntimeContext,
  ): void {

    if (
      staged.configurationVersion !==
        supplied.configurationVersion ||
      staged.state !== supplied.state
    ) {
      throw new NavigationRuntimeControllerError(
        'Rollback snapshot does not match the original staged snapshot.',
        context.transactionId,
      );
    }
  }

  /**
   * Check runtime readiness.
   */
  private assertAvailable(
    context: NavigationStateRuntimeContext,
  ): void {

    if (!this.runtime.isReady()) {
      throw new NavigationRuntimeControllerError(
        'Navigation runtime is not ready.',
        context.transactionId,
      );
    }
  }

  /**
   * Check a configuration version.
   */
  private assertVersion(
    expected: number,
    actual: number | undefined,
    message: string,
    context: NavigationStateRuntimeContext,
  ): void {

    if (actual !== expected) {
      throw new NavigationRuntimeControllerError(
        `${message} Expected: ${expected}, actual: ${actual ?? 'unknown'}.`,
        context.transactionId,
      );
    }
  }

  /**
   * Create a normalized runtime update result.
   */
  private createResult(
    status: 'applied' | 'restored',
    staged: StagedRuntimeUpdate<TState>,
  ): NavigationRuntimeUpdateResult {

    const configurationVersion =
      status === 'applied'
        ? staged.update.next.configurationVersion
        : staged.update.previous.configurationVersion;

    return {
      status,
      configurationVersion,
      transactionId: staged.context.transactionId,
    };
  }

  /**
   * Convert an unknown error into a readable message.
   */
  private getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }

    return String(error);
  }

  /**
   * Release transaction resources and its lock.
   */
  private releaseTransaction(
    transactionId: string,
  ): void {

    this.stagedUpdates.delete(transactionId);

    if (this.activeTransactionId === transactionId) {
      this.activeTransactionId = undefined;
    }
  }
}
