
import type {
  TransitionAnimationResult,
  TransitionScreenController,
  TransitionScreenIdentity,
} from '../TransitionTypes';

/**
 * Represents a screen that can be connected to
 * the Navigation Engine transition system.
 */
export interface TransitionScreenAdapter {
  /**
   * Attach a screen controller to the adapter.
   */
  attach(
    identity: TransitionScreenIdentity,
    controller: TransitionScreenController,
  ): void;

  /**
   * Detach a screen from the adapter.
   */
  detach(routeKey: string): void;

  /**
   * Get the controller associated with a route.
   */
  getController(
    routeKey: string,
  ): TransitionScreenController | undefined;

  /**
   * Check whether a screen is registered.
   */
  isAttached(routeKey: string): boolean;

  /**
   * Execute screen entrance animation.
   */
  enter(routeKey: string): Promise<TransitionAnimationResult>;

  /**
   * Execute screen exit animation.
   */
  exit(routeKey: string): Promise<TransitionAnimationResult>;

  /**
   * Cancel the active animation for a screen.
   */
  cancel(routeKey: string): void;

  /**
   * Dispose all attached screen controllers.
   */
  dispose(): void;
}
