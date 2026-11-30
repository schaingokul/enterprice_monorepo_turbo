import type {
  TransitionAnimationConfig,
} from '../TransitionConfig';

import type {
  TransitionAnimationResult,
} from '../TransitionTypes';

/**
 * Animation phases supported by the transition system.
 */
export type TransitionPhase =
  | 'enter'
  | 'exit';

/**
 * Platform-independent animation driver.
 *
 * Native and Web implementations must implement
 * this contract.
 */
export interface TransitionAnimationDriver {

  /**
   * Execute an animation.
   */
  animate(
    phase: TransitionPhase,
    config: TransitionAnimationConfig,
  ): Promise<TransitionAnimationResult>;

  /**
   * Cancel the currently running animation.
   */
  cancel(): void;
}