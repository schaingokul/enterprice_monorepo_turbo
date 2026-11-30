import type {
  ScreenTransitionConfig,
} from '../TransitionConfig';

import type {
  TransitionAnimationResult,
  TransitionScreenController,
} from '../TransitionTypes';

import type {
  TransitionAnimationDriver,
  TransitionPhase,
} from './TransitionAnimationDriver';

/**
 * Platform-independent screen transition controller.
 */
export class TransitionController
  implements TransitionScreenController {

  private readonly driver: TransitionAnimationDriver;

  private readonly config: ScreenTransitionConfig;

  private executionId = 0;

  private active = false;

  constructor(
    driver: TransitionAnimationDriver,
    config: ScreenTransitionConfig,
  ) {
    this.driver = driver;
    this.config = config;
  }

  /**
   * Execute screen entrance animation.
   */
  async enter(): Promise<TransitionAnimationResult> {
    return this.execute('enter');
  }

  /**
   * Execute screen exit animation.
   */
  async exit(): Promise<TransitionAnimationResult> {
    return this.execute('exit');
  }

  /**
   * Execute the requested animation.
   */
  private async execute(
    phase: TransitionPhase,
  ): Promise<TransitionAnimationResult> {

    // Screen transitions are disabled.
    if (this.config.enabled !== true) {
      return { finished: true };
    }

    const animationConfig = this.config[phase];

    // Animation is not configured or explicitly disabled.
    if (
      !animationConfig ||
      animationConfig.enabled === false ||
      animationConfig.type === 'none'
    ) {
      return { finished: true };
    }

    // Prevent simultaneous animations on one controller.
    if (this.active) {
      return {
        finished: false,
        cancelled: true,
        reason: 'Another animation is already running.',
      };
    }

    this.active = true;

    const currentExecutionId = ++this.executionId;

    try {

      const result = await this.driver.animate(
        phase,
        animationConfig,
      );

      // Ignore stale animation results after cancellation.
      if (currentExecutionId !== this.executionId) {
        return {
          finished: false,
          cancelled: true,
          reason: 'Animation was cancelled.',
        };
      }

      return result;

    } catch (error) {

      if (currentExecutionId !== this.executionId) {
        return {
          finished: false,
          cancelled: true,
          reason: 'Animation was cancelled.',
        };
      }

      return {
        finished: false,
        reason:
          error instanceof Error
            ? error.message
            : String(error),
      };

    } finally {

      if (currentExecutionId === this.executionId) {
        this.active = false;
      }
    }
  }

  /**
   * Cancel the active animation.
   */
  cancel(): void {

    if (!this.active) {
      return;
    }

    // Invalidate the currently running execution.
    this.executionId++;

    this.active = false;

    this.driver.cancel();
  }
}