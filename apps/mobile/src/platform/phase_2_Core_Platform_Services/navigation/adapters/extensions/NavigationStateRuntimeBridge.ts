
import type {
  NavigationTree,
} from '../../models';

/**
 * NavigationStateRuntimeBridge
 *
 * Defines the contract between the configuration transaction
 * system and the mounted navigation runtime.
 */

export interface NavigationStateRuntimeContext {
  readonly configurationVersion: number;
  readonly transactionId: string;
}

/**
 * Runtime snapshot containing both navigation state
 * and its corresponding configuration tree.
 */
export interface NavigationStateRuntimeSnapshot<TState> {
  readonly state: TState;
  readonly tree: NavigationTree;
  readonly configurationVersion: number;
}

/**
 * Prepared runtime configuration update.
 */
export interface PreparedNavigationRuntimeUpdate<TState> {
  readonly previous: NavigationStateRuntimeSnapshot<TState>;
  readonly next: NavigationStateRuntimeSnapshot<TState>;
}

/**
 * Runtime bridge contract.
 */
export interface NavigationStateRuntimeBridge<TState> {

  /**
   * Stage the configuration and state update.
   * Must not modify the live navigation runtime.
   */
  prepareStateUpdate(
    update: PreparedNavigationRuntimeUpdate<TState>,
    context: NavigationStateRuntimeContext,
  ): Promise<void> | void;

  /**
   * Apply the prepared configuration.
   * Resolves after the renderer acknowledges the update.
   */
  applyState(
    update: PreparedNavigationRuntimeUpdate<TState>,
    context: NavigationStateRuntimeContext,
  ): Promise<void> | void;

  /**
   * Restore the previous configuration and state.
   */
  restoreState(
    previous: NavigationStateRuntimeSnapshot<TState>,
    context: NavigationStateRuntimeContext,
  ): Promise<void> | void;

  /**
   * Check runtime availability.
   */
  isAvailable(): boolean;
}
