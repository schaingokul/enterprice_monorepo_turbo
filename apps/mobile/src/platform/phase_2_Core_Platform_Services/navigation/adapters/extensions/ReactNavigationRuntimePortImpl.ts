
import type { NavigationRuntimeStore } from '../../runtime/NavigationRuntimeStore';
import { navigationRef } from '../../services/NavigationRef';

import type {
  NavigationRuntimeAcknowledgement,
} from '../../runtime/NavigationRuntimeAcknowledgement';

import type {
    NavigationStateRuntimeContext,
  NavigationStateRuntimeSnapshot,
  PreparedNavigationRuntimeUpdate,

} from './NavigationStateRuntimeBridge';



import type {
  ReactNavigationRuntimePort,
} from './ReactNavigationRuntimePort';

import { ReconcilerNavigationState } from './NavigationStateReconciler';

interface StagedRuntimeUpdate<TState> {
  readonly update: PreparedNavigationRuntimeUpdate<TState>;
  readonly transactionId: string;
  status: 'prepared' | 'applying' | 'applied' | 'restoring';
}

export class ReactNavigationRuntimePortImpl<
  TState extends ReconcilerNavigationState,
> implements ReactNavigationRuntimePort<TState> {
  private readonly stagedUpdates = new Map<
    string,
    StagedRuntimeUpdate<TState>
  >();

  constructor(
    private readonly runtimeStore: NavigationRuntimeStore,
    private readonly acknowledgement: NavigationRuntimeAcknowledgement,
  ) {}

  isReady(): boolean {
    return this.runtimeStore.isInitialized();
  }

  getConfigurationVersion(): number | undefined {
    if (!this.runtimeStore.isInitialized()) {
      return undefined;
    }

    return this.runtimeStore.getVersion();
  }

  async prepare(
    update: PreparedNavigationRuntimeUpdate<TState>,
    context: NavigationStateRuntimeContext,
  ): Promise<void> {
    if (!this.isReady()) {
      throw new Error(
        'Navigation runtime is not initialized.',
      );
    }

    if (!context.transactionId.trim()) {
      throw new Error(
        'Transaction ID cannot be empty.',
      );
    }

    if (
      context.configurationVersion !==
      update.next.configurationVersion
    ) {
      throw new Error(
        'Runtime update configuration version mismatch.',
      );
    }

    if (this.stagedUpdates.has(context.transactionId)) {
      throw new Error(
        `Runtime transaction ${context.transactionId} is already staged.`,
      );
    }

    const currentSnapshot = this.runtimeStore.getSnapshot();

    if (!currentSnapshot) {
      throw new Error(
        'Current navigation runtime snapshot is unavailable.',
      );
    }

    if (
      currentSnapshot.configurationVersion !==
      update.previous.configurationVersion
    ) {
      throw new Error(
        'Runtime configuration changed before update preparation.',
      );
    }

    if (
      currentSnapshot.tree !== update.previous.tree
    ) {
      throw new Error(
        'Runtime tree does not match the previous snapshot.',
      );
    }

    if (
      update.next.configurationVersion !==
      update.previous.configurationVersion + 1
    ) {
      throw new Error(
        'Runtime configuration version must increment by one.',
      );
    }

    this.stagedUpdates.set(context.transactionId, {
      update,
      transactionId: context.transactionId,
      status: 'prepared',
    });
  }

  async apply(
    update: PreparedNavigationRuntimeUpdate<TState>,
    context: NavigationStateRuntimeContext,
  ): Promise<void> {
    const staged = this.getStagedUpdate(
      context.transactionId,
      update,
    );

    if (staged.status === 'applied') {
      return;
    }

    if (staged.status !== 'prepared') {
      throw new Error(
        `Cannot apply runtime update while status is ${staged.status}.`,
      );
    }

    staged.status = 'applying';

    const acknowledgementContext = {
      transactionId: context.transactionId,
      configurationVersion: update.next.configurationVersion,
    };

    // Register the acknowledgement before publishing.
    // This prevents a fast React render from acknowledging
    // before the waiting promise has been registered.
    const renderAcknowledgement =
      this.acknowledgement.waitForRender(
        acknowledgementContext,
      );

    try {
      this.runtimeStore.publish(
        update.next.tree,
        update.next.configurationVersion,
        context.transactionId,
      );

      await renderAcknowledgement;

      // Apply the prepared state only after the provider has
      // rendered the matching route configuration. resetRoot is
      // the public React Navigation API for replacing root state.
      if (update.next.state !== update.previous.state) {
        navigationRef.resetRoot(
          update.next.state as Parameters<typeof navigationRef.resetRoot>[0],
        );
      }

      staged.status = 'applied';
    } catch (error) {
      this.acknowledgement.reject(
        context.transactionId,
        error instanceof Error
          ? error
          : new Error('Runtime apply failed.'),
      );

      throw error;
    }
  }

  async restore(
    previous: NavigationStateRuntimeSnapshot<TState>,
    context: NavigationStateRuntimeContext,
  ): Promise<void> {
    const staged = this.stagedUpdates.get(
      context.transactionId,
    );

    if (!staged) {
      throw new Error(
        `Runtime transaction ${context.transactionId} was not found.`,
      );
    }

    if (
      previous.configurationVersion !==
      staged.update.previous.configurationVersion
    ) {
      throw new Error(
        'Rollback snapshot version mismatch.',
      );
    }

    if (
      previous.tree !== staged.update.previous.tree
    ) {
      throw new Error(
        'Rollback tree does not match the original runtime snapshot.',
      );
    }

    const currentSnapshot = this.runtimeStore.getSnapshot();

    if (!currentSnapshot) {
      throw new Error(
        'Current runtime snapshot is unavailable during rollback.',
      );
    }

    // If apply never published the new tree, no restoration
    // or React render acknowledgement is necessary.
    if (
      currentSnapshot.configurationVersion ===
        previous.configurationVersion &&
      currentSnapshot.transactionId !== context.transactionId
    ) {
      this.stagedUpdates.delete(context.transactionId);
      return;
    }

    if (
      currentSnapshot.transactionId !== context.transactionId
    ) {
      throw new Error(
        'Cannot restore runtime: transaction ownership mismatch.',
      );
    }

    staged.status = 'restoring';

    const acknowledgementContext = {
      transactionId: context.transactionId,
      configurationVersion: previous.configurationVersion,
    };

    const renderAcknowledgement =
      this.acknowledgement.waitForRender(
        acknowledgementContext,
      );

    try {
      this.runtimeStore.restore(
        previous,
        context.transactionId,
      );

      await renderAcknowledgement;

      if (previous.state !== staged.update.next.state) {
        navigationRef.resetRoot(
          previous.state as Parameters<typeof navigationRef.resetRoot>[0],
        );
      }

      this.stagedUpdates.delete(context.transactionId);
    } catch (error) {
      this.acknowledgement.reject(
        context.transactionId,
        error instanceof Error
          ? error
          : new Error('Runtime restoration failed.'),
      );

      throw error;
    }
  }

  private getStagedUpdate(
    transactionId: string,
    update: PreparedNavigationRuntimeUpdate<TState>,
  ): StagedRuntimeUpdate<TState> {
    const staged = this.stagedUpdates.get(transactionId);

    if (!staged) {
      throw new Error(
        `Runtime transaction ${transactionId} is not prepared.`,
      );
    }

    if (staged.update !== update) {
      throw new Error(
        'Runtime update does not match the staged transaction.',
      );
    }

    return staged;
  }
}
