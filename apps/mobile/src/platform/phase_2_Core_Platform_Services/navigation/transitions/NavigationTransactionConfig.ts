
import type { TransitionMode } from '../transitions/TransitionTypes';

/**
 * Controls how a navigation operation is coordinated.
 */
export interface NavigationTransactionConfig {
  /**
   * Enable or disable transaction coordination.
   */
  enabled?: boolean;

  /**
   * How outgoing and incoming navigation operations coordinate.
   */
  mode?: TransitionMode;

  /**
   * Whether navigation is managed by the engine.
   */
  managed?: boolean;

  /**
   * Whether another transaction may start while one is active.
   */
  preventConcurrent?: boolean;
}
