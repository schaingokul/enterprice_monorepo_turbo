
import type {
  NavigationUpdateTransactionContext,
  NavigationUpdateParticipant,
  PreparedNavigationUpdateOperation,
} from '../../configuration/NavigationUpdateTransaction';

import type {
  ReconcilerNavigationState,
} from './NavigationStateReconciler';

import type {
  NavigationStateUpdateCoordinator,
} from './NavigationStateUpdateCoordinator';

import type {
  NavigationRuntimeController,
} from './NavigationRuntimeController';

import {
  NavigationRuntimeControllerError,
} from './NavigationRuntimeController';

import type {
  PreparedNavigationRuntimeUpdate,
  NavigationStateRuntimeContext,
} from './NavigationStateRuntimeBridge';

type ParticipantOperationStatus =
  | 'prepared'
  | 'committing'
  | 'committed'
  | 'rolling-back'
  | 'rolled-back'
  | 'rollback-failed';

/**
 * Navigation-state transaction participant.
 *
 * Coordinates navigation-state preservation with the
 * configuration update transaction.
 */
export class NavigationStateUpdateParticipant<
  TState extends ReconcilerNavigationState,
> implements NavigationUpdateParticipant {

  readonly name = 'NavigationStateUpdateParticipant';

  constructor(
    private readonly coordinator:
      NavigationStateUpdateCoordinator<TState>,

    private readonly runtime:
      NavigationRuntimeController<TState>,
  ) {}

  async prepare(
    context: NavigationUpdateTransactionContext,
  ): Promise<PreparedNavigationUpdateOperation> {

    const update = context.update;

    if (!this.runtime.isReady()) {
      throw new NavigationRuntimeControllerError(
        'Navigation runtime is not ready.',
        context.transactionId,
      );
    }

    /**
     * Step 1: Prepare navigation-state reconciliation.
     */
    const result = this.coordinator.prepareUpdate(
      update.plan,
    );

    if (result.status !== 'prepared') {
      throw new NavigationRuntimeControllerError(
        [
          'Unable to prepare navigation state update.',
          `Status: ${result.status}.`,
          ...result.reasons,
        ].join(' '),
        context.transactionId,
      );
    }

    if (!result.snapshot) {
      throw new NavigationRuntimeControllerError(
        'Previous navigation snapshot is missing.',
        context.transactionId,
      );
    }

    if (!result.reconciliation?.state) {
      throw new NavigationRuntimeControllerError(
        'Reconciled navigation state is missing.',
        context.transactionId,
      );
    }

    /**
     * Step 2: Build the runtime update.
     *
     * The state assertion is retained temporarily because the
     * coordinator result type must be checked separately.
     * Prefer making reconciliation.state return TState directly.
     */
    const runtimeUpdate: PreparedNavigationRuntimeUpdate<TState> = {
      previous: {
        state: result.snapshot.state,
        tree: update.previous.tree,
        configurationVersion: update.previous.version,
      },

      next: {
        state: result.reconciliation.state as TState,
        tree: update.next.tree,
        configurationVersion: update.next.version,
      },
    };

    /**
     * Step 3: Build runtime transaction context.
     */
    const runtimeContext: NavigationStateRuntimeContext = {
      transactionId: context.transactionId,
      configurationVersion: update.next.version,
    };

    /**
     * Step 4: Stage the runtime update.
     *
     * The controller owns cleanup if its prepare operation fails.
     */
    await this.runtime.prepare(
      runtimeUpdate,
      runtimeContext,
    );

    let status: ParticipantOperationStatus = 'prepared';

    let commitPromise: Promise<void> | undefined;
    let rollbackPromise: Promise<void> | undefined;

    /**
     * Return the prepared participant operation.
     */
    return {
      commit: async (): Promise<void> => {
        if (status === 'committed') {
          return;
        }

        if (
          status === 'rolling-back' ||
          status === 'rolled-back' ||
          status === 'rollback-failed'
        ) {
          throw new NavigationRuntimeControllerError(
            `Cannot commit navigation update in status "${status}".`,
            context.transactionId,
          );
        }

        /**
         * Prevent duplicate concurrent commit operations.
         */
        if (commitPromise) {
          return commitPromise;
        }

        status = 'committing';

        commitPromise = (async (): Promise<void> => {
          const result = await this.runtime.apply(
            runtimeUpdate,
            runtimeContext,
          );

          if (result.status !== 'applied') {
            throw new NavigationRuntimeControllerError(
              'Runtime did not confirm that the navigation update was applied.',
              context.transactionId,
            );
          }

          status = 'committed';
        })();

        try {
          await commitPromise;
        } catch (error) {
          /**
           * Keep the operation eligible for rollback.
           */
          status = 'committing';

          throw error;
        }
      },

      rollback: async (): Promise<void> => {
        if (status === 'rolled-back') {
          return;
        }

        if (rollbackPromise) {
          return rollbackPromise;
        }

        /**
         * Do not start another restoration while a previous
         * restoration is already running.
         */
        status = 'rolling-back';

        rollbackPromise = (async (): Promise<void> => {
          /**
           * Wait for an in-flight commit to finish.
           *
           * A failed apply may have partially changed the runtime,
           * so restoration must still be attempted.
           */
          if (commitPromise) {
            try {
              await commitPromise;
            } catch {
              // Continue to restore the previous state.
            }
          }

          const result = await this.runtime.restore(
            runtimeUpdate.previous,
            runtimeContext,
          );

          if (result.status !== 'restored') {
            throw new NavigationRuntimeControllerError(
              'Runtime did not confirm restoration of the previous navigation state.',
              context.transactionId,
            );
          }

          status = 'rolled-back';
        })();

        try {
          await rollbackPromise;
        } catch (error) {
          /**
           * Permit a later rollback retry.
           */
          rollbackPromise = undefined;
          status = 'rollback-failed';

          throw error;
        }
      },
        // ADD THIS METHOD HERE
        finalize: (): void => {
          this.runtime.finalize(context.transactionId);
        },
    };
  }
}
