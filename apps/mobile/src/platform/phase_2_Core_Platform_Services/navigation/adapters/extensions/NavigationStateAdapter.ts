
import type {
  NavigationStateReconciliationContext,
} from '../../state/NavigationStateReconciler';

import type {
  NavigationStateSnapshot,
} from '../../state/NavigationStateSnapshot';

/**
 * Identifies the currently active route within
 * the complete nested navigation hierarchy.
 */
export interface NavigationStateRouteIdentity {
  readonly routeName: string;
  readonly routeKey: string;
  readonly routePath: readonly string[];
  readonly activeNavigatorPath: readonly string[];
  readonly params?: object;
}

/**
 * Framework-independent contract for inspecting
 * and reconciling navigation state.
 *
 * This interface is separate from NavigationAdapter.
 * Existing navigation command implementations remain unchanged.
 */
export interface NavigationStateAdapter<TState = unknown> {

  /**
   * Indicates whether the underlying navigation
   * state is currently accessible.
   */
  isStateAvailable(): boolean;

  /**
   * Returns the current root navigation state.
   */
  getRootState(): TState | undefined;

  /**
   * Returns the identity of the currently active route.
   */
  getCurrentRouteIdentity():
    | NavigationStateRouteIdentity
    | undefined;

  /**
   * Captures navigation state and its metadata
   * for configuration updates.
   */
  captureSnapshot(
    configurationVersion: number,
  ): NavigationStateSnapshot<TState> | undefined;

  /**
   * Checks whether the active route remains valid
   * after state reconciliation.
   */
  isActiveRouteValid(state: TState): boolean;

  /**
   * Returns all route names in the nested state tree.
   */
  getRouteNames(state: TState): readonly string[];

  /**
   * Produces a reconciled state without modifying
   * the original navigation state.
   */
  reconcileState(
    state: TState,
    context: NavigationStateReconciliationContext,
  ): TState;
}
