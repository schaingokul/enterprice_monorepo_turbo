
import type {
  NavigationConfigurationManager,
  PreparedNavigationUpdate,
} from './NavigationConfigurationManager';

import type {
  NavigationConfigurationSnapshot,
} from './NavigationConfigurationSnapshot';

import type {
  NavigationUpdatePlan,
} from './NavigationUpdatePlan';

import { NavigationUpdateLock } from './NavigationUpdateLock';

/**
 * Lifecycle states of a navigation update transaction.
 */
export type NavigationUpdateTransactionStatus =
  | 'idle'
  | 'preparing'
  | 'prepared'
  | 'committing'
  | 'finalizing'
  | 'committed'
  | 'rolling-back'
  | 'rolled-back'
  | 'failed';

/**
 * Context supplied to every transaction participant.
 */
export interface NavigationUpdateTransactionContext {
  readonly transactionId: string;
  readonly update: PreparedNavigationUpdate;
}

/**
 * Prepared operation returned by a transaction participant.
 *
 * Each participant stages its changes without exposing
 * partially updated runtime state.
 */
export interface PreparedNavigationUpdateOperation {
  /**
   * Apply the staged changes.
   */
  commit(): Promise<void> | void;

  /**
   * Restore the previous state.
   *
   * Must be safe after preparation, whether or not commit
   * has already executed.
   */
  rollback(): Promise<void> | void;

  /**
   * Release staged resources after the entire transaction
   * has committed successfully.
   *
   * Must not perform another visible state transition.
   */
  finalize?(): Promise<void> | void;
}

/**
 * A subsystem participating in the navigation update.
 */
export interface NavigationUpdateParticipant {
  readonly name: string;

  /**
   * Validate and stage its portion of the update.
   *
   * Must not modify the active runtime state.
   *
   * If preparation fails after acquiring resources,
   * the participant must clean up those resources itself.
   */
  prepare(
    context: NavigationUpdateTransactionContext,
  ): Promise<PreparedNavigationUpdateOperation>;
}

/**
 * Successful transaction result.
 */
export interface NavigationUpdateTransactionResult {
  readonly transactionId: string;

  readonly status: 'committed';

  readonly snapshot: NavigationConfigurationSnapshot;

  readonly plan: NavigationUpdatePlan;

  /**
   * Cleanup errors that occurred after the configuration
   * transaction was already committed.
   *
   * These errors do not mean the configuration update failed.
   */
  readonly finalizationErrors: readonly Error[];
}

/**
 * Transaction failure phase.
 */
export type NavigationUpdateFailurePhase =
  | 'configuration-prepare'
  | 'participant-prepare'
  | 'participant-commit'
  | 'configuration-commit'
  | 'rollback';

/**
 * Transaction failure details.
 */
export class NavigationUpdateTransactionError extends Error {
  readonly transactionId: string;

  readonly failedParticipant?: string;

  readonly rollbackErrors: readonly Error[];

  readonly phase?: NavigationUpdateFailurePhase;

  readonly cause?: unknown;

  constructor(
    message: string,
    transactionId: string,
    failedParticipant?: string,
    rollbackErrors: readonly Error[] = [],
    cause?: unknown,
    phase?: NavigationUpdateFailurePhase,
  ) {
    super(message);

    this.name = 'NavigationUpdateTransactionError';
    this.transactionId = transactionId;
    this.failedParticipant = failedParticipant;
    this.rollbackErrors = rollbackErrors;
    this.cause = cause;
    this.phase = phase;

    Object.setPrototypeOf(
      this,
      NavigationUpdateTransactionError.prototype,
    );
  }
}

/**
 * Internal participant operation.
 */
interface TransactionOperation {
  readonly participant: NavigationUpdateParticipant;

  readonly prepared: PreparedNavigationUpdateOperation;
}

/**
 * Coordinates configuration updates across navigation subsystems.
 *
 * Lifecycle:
 *
 * 1. Prepare configuration.
 * 2. Prepare participants.
 * 3. Commit participants.
 * 4. Commit configuration snapshot.
 * 5. Finalize participants.
 *
 * On failure before snapshot commit:
 * - Roll back all successfully prepared participants
 *   in reverse preparation order.
 */
export class NavigationUpdateTransaction {
  private status: NavigationUpdateTransactionStatus = 'idle';

  private readonly participants:
    readonly NavigationUpdateParticipant[];

  private readonly updateLock: NavigationUpdateLock;

  constructor(
    private readonly configurationManager:
      NavigationConfigurationManager,

    participants: readonly NavigationUpdateParticipant[] = [],
    updateLock?: NavigationUpdateLock,
  ) {
      this.updateLock = updateLock ?? NavigationUpdateLock.forOwner(configurationManager);
    this.participants = [...participants];

    this.validateParticipants();
  }

  /**
 * Execute a configuration update under the shared transaction lock.
 *
 * Multiple transaction instances sharing the same
 * NavigationConfigurationManager execute sequentially.
 */
  async execute(
    tree: Parameters<
      NavigationConfigurationManager['prepareUpdate']
    >[0],
  ): Promise<NavigationUpdateTransactionResult> {
    return this.updateLock.runExclusive(
      () => this.executeLocked(tree),
    );
  }

  /**
   * Execute a complete configuration update.
   *
 * A transaction coordinator can execute updates repeatedly. The
 * shared update lock serializes runs and status describes the
 * most recent run.
   */
private async executeLocked(
    tree: Parameters<
      NavigationConfigurationManager['prepareUpdate']
    >[0],
  ): Promise<NavigationUpdateTransactionResult> {

    if (
      this.status === 'preparing' ||
      this.status === 'prepared' ||
      this.status === 'committing' ||
      this.status === 'finalizing' ||
      this.status === 'rolling-back'
    ) {
      throw new Error(
        '[NavigationUpdateTransaction] A transaction is already in progress.',
      );
    }

    const transactionId = this.createTransactionId();

    const operations: TransactionOperation[] = [];

    let failedParticipant: string | undefined;

    let failurePhase: NavigationUpdateFailurePhase =
      'configuration-prepare';

    let update: PreparedNavigationUpdate;

    this.status = 'preparing';

    /**
     * PHASE 1: Prepare configuration.
     */
    try {
      update = this.configurationManager.prepareUpdate(tree);
    } catch (error) {
      this.status = 'failed';

      throw this.createTransactionError(
        'Failed to prepare the navigation configuration.',
        transactionId,
        undefined,
        [],
        error,
        'configuration-prepare',
      );
    }

    const context: NavigationUpdateTransactionContext = {
      transactionId,
      update,
    };

    /**
     * PHASE 2: Prepare participants.
     */
    try {
      failurePhase = 'participant-prepare';

      for (const participant of this.participants) {
        failedParticipant = participant.name;

        const prepared = await participant.prepare(context);

        this.validatePreparedOperation(
          prepared,
          participant.name,
        );

        operations.push({
          participant,
          prepared,
        });
      }

      this.status = 'prepared';
    } catch (error) {
      return this.rollbackAndThrow(
        error,
        transactionId,
        failedParticipant,
        failurePhase,
        operations,
      );
    }

    /**
     * PHASE 3: Commit participants.
     */
    try {
      this.status = 'committing';

      failurePhase = 'participant-commit';

      for (const operation of operations) {
        failedParticipant = operation.participant.name;

        await operation.prepared.commit();
      }
    } catch (error) {
      return this.rollbackAndThrow(
        error,
        transactionId,
        failedParticipant,
        failurePhase,
        operations,
      );
    }

    /**
     * PHASE 4: Commit the configuration snapshot.
     *
     * The configuration manager is the authoritative owner
     * of the active configuration version.
     *
     * commitSnapshot() must be atomic: on failure, it must
     * leave the previous snapshot unchanged.
     */
    let snapshot: NavigationConfigurationSnapshot;

    try {
      failurePhase = 'configuration-commit';

      failedParticipant = undefined;

      snapshot = this.configurationManager.commitSnapshot(
        update,
      );
    } catch (error) {
      return this.rollbackAndThrow(
        error,
        transactionId,
        undefined,
        failurePhase,
        operations,
      );
    }

    /**
     * PHASE 5: Finalize participants.
     *
     * The configuration snapshot is already committed.
     *
     * Finalization is cleanup-only. Failure here must not
     * trigger rollback of the committed configuration.
     */
    this.status = 'finalizing';

    const finalizationErrors = await this.finalizeParticipants(
      operations,
    );

    /**
     * The configuration update remains committed even if
     * a participant could not release temporary resources.
     */
    this.status = 'committed';

    return {
      transactionId,
      status: 'committed',
      snapshot,
      plan: update.plan,
      finalizationErrors,
    };
  }

  /**
   * Get the current transaction lifecycle state.
   */
  getStatus(): NavigationUpdateTransactionStatus {
    return this.status;
  }

  /**
   * Finalize all participants.
   *
   * Continue finalizing remaining participants even if one
   * participant fails its cleanup operation.
   */
  private async finalizeParticipants(
    operations: readonly TransactionOperation[],
  ): Promise<Error[]> {

    const errors: Error[] = [];

    for (const operation of operations) {
      if (!operation.prepared.finalize) {
        continue;
      }

      try {
        await operation.prepared.finalize();
      } catch (error) {
        errors.push(this.toError(error));
      }
    }

    return errors;
  }

  /**
   * Roll back successfully prepared participants in reverse order.
   */
  private async rollbackAndThrow(
    error: unknown,
    transactionId: string,
    failedParticipant: string | undefined,
    phase: NavigationUpdateFailurePhase,
    operations: readonly TransactionOperation[],
  ): Promise<never> {

    this.status = 'rolling-back';

    const rollbackErrors: Error[] = [];

    for (const operation of [...operations].reverse()) {
      try {
        await operation.prepared.rollback();
      } catch (rollbackError) {
        rollbackErrors.push(
          this.toError(rollbackError),
        );
      }
    }

    this.status =
      rollbackErrors.length > 0
        ? 'failed'
        : 'rolled-back';

    throw this.createTransactionError(
      `Navigation configuration update failed: ${this.toError(error).message}`,
      transactionId,
      failedParticipant,
      rollbackErrors,
      error,
      phase,
    );
  }

  /**
   * Validate a participant's prepared operation.
   */
  private validatePreparedOperation(
    prepared: PreparedNavigationUpdateOperation,
    participantName: string,
  ): void {

    if (
      !prepared ||
      typeof prepared.commit !== 'function' ||
      typeof prepared.rollback !== 'function'
    ) {
      throw new Error(
        `[NavigationUpdateTransaction] Participant "${participantName}" returned an invalid prepared operation.`,
      );
    }

    if (
      prepared.finalize !== undefined &&
      typeof prepared.finalize !== 'function'
    ) {
      throw new Error(
        `[NavigationUpdateTransaction] Participant "${participantName}" returned an invalid finalize operation.`,
      );
    }
  }

  /**
   * Validate participant definitions.
   */
  private validateParticipants(): void {
    const names = new Set<string>();

    for (const participant of this.participants) {
      if (
        !participant ||
        typeof participant.name !== 'string' ||
        !participant.name.trim()
      ) {
        throw new Error(
          '[NavigationUpdateTransaction] Every participant must have a valid name.',
        );
      }

      const name = participant.name.trim();

      if (names.has(name)) {
        throw new Error(
          `[NavigationUpdateTransaction] Duplicate participant: ${name}`,
        );
      }

      if (typeof participant.prepare !== 'function') {
        throw new Error(
          `[NavigationUpdateTransaction] Invalid prepare operation: ${name}`,
        );
      }

      names.add(name);
    }
  }

  /**
   * Create a transaction error while preserving the original cause.
   */
  private createTransactionError(
    message: string,
    transactionId: string,
    failedParticipant?: string,
    rollbackErrors: readonly Error[] = [],
    cause?: unknown,
    phase?: NavigationUpdateFailurePhase,
  ): NavigationUpdateTransactionError {

    return new NavigationUpdateTransactionError(
      message,
      transactionId,
      failedParticipant,
      rollbackErrors,
      cause,
      phase,
    );
  }

  /**
   * Convert unknown errors into Error objects.
   */
  private toError(error: unknown): Error {
    return error instanceof Error
      ? error
      : new Error(String(error));
  }

  /**
   * Generate an identifier for this transaction.
   */
  private createTransactionId(): string {
    return `navigation-update-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 9)}`;
  }
}
