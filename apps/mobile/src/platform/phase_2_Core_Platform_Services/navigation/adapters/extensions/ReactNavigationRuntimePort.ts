
import type {
  NavigationStateRuntimeContext,
  NavigationStateRuntimeSnapshot,
  PreparedNavigationRuntimeUpdate,
} from './NavigationStateRuntimeBridge';

import type {
  ReconcilerNavigationState,
} from './NavigationStateReconciler';

/**
 * Runtime operations delegated to the mounted navigation renderer.
 *
 * The implementation coordinates configuration changes with the
 * existing NavigationContainer and navigator instances.
 */
export interface ReactNavigationRuntimePort<
  TState extends ReconcilerNavigationState = ReconcilerNavigationState,
> {
  /**
   * Check whether the NavigationContainer and renderer are ready.
   */
  isReady(): boolean;

  /**
   * Stage the next configuration and navigation state.
   *
   * Must not modify the currently visible navigation state.
   */
  prepare(
    update: PreparedNavigationRuntimeUpdate<TState>,
    context: NavigationStateRuntimeContext,
  ): Promise<void> | void;

  /**
   * Apply the staged configuration.
   *
   * Resolves after the renderer has accepted the update.
   * The controller verifies the acknowledged version afterward.
   */
  apply(
    update: PreparedNavigationRuntimeUpdate<TState>,
    context: NavigationStateRuntimeContext,
  ): Promise<void> | void;

  /**
   * Restore the previous configuration and navigation state.
   *
   * Resolves after the renderer has accepted the restoration.
   */
  restore(
    previous: NavigationStateRuntimeSnapshot<TState>,
    context: NavigationStateRuntimeContext,
  ): Promise<void> | void;

  /**
   * Return the configuration version currently acknowledged
   * by the mounted renderer.
   */
  getConfigurationVersion(): number | undefined;
}
