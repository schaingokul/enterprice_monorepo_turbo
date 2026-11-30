
import type {
  ReconcilerNavigationState,
} from './NavigationStateReconciler';

import type {
  NavigationStateRuntimeContext,
  NavigationStateRuntimeSnapshot,
  PreparedNavigationRuntimeUpdate,
} from './NavigationStateRuntimeBridge';

/**
 * Runtime update status.
 */
export type NavigationRuntimeUpdateStatus =
  | 'idle'
  | 'prepared'
  | 'applying'
  | 'applied'
  | 'restoring'
  | 'restored'
  | 'failed';

/**
 * Runtime update result.
 */
export interface NavigationRuntimeUpdateResult {
  readonly status: NavigationRuntimeUpdateStatus;
  readonly configurationVersion: number;
  readonly transactionId: string;
}

/**
 * Runtime controller contract.
 *
 * This interface separates transaction orchestration
 * from React Navigation implementation details.
 */
export interface NavigationRuntimeController<
  TState extends ReconcilerNavigationState = ReconcilerNavigationState,
> {

  /**
   * Check whether the mounted navigation runtime is ready.
   */
  isReady(): boolean;

  /**
   * Stage an update without modifying live navigation state.
   */
  prepare(
    update: PreparedNavigationRuntimeUpdate<TState>,
    context: NavigationStateRuntimeContext,
  ): Promise<void>;

  /**
   * Apply a previously prepared update.
   */
  apply(
    update: PreparedNavigationRuntimeUpdate<TState>,
    context: NavigationStateRuntimeContext,
  ): Promise<NavigationRuntimeUpdateResult>;

  /**
   * Restore the previous runtime state.
   */
  restore(
    previous: NavigationStateRuntimeSnapshot<TState>,
    context: NavigationStateRuntimeContext,
  ): Promise<NavigationRuntimeUpdateResult>;

  /**
   * Return the currently applied configuration version.
   */
  getConfigurationVersion(): number | undefined;

    // ADD THIS METHOD
  finalize(transactionId: string): void;
}

/**
 * Runtime controller errors.
 */
export class NavigationRuntimeControllerError extends Error {

  readonly name = 'NavigationRuntimeControllerError';

  constructor(
    message: string,
    public readonly transactionId?: string,
    public readonly cause?: unknown,
  ) {
    super(message);

    Object.setPrototypeOf(
      this,
      NavigationRuntimeControllerError.prototype,
    );
  }
}
