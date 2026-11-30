
import type {
  ScreenTransitionConfig,
} from './TransitionConfig';

import type {
  TransitionAnimationResult,
  TransitionScreenController,
} from './TransitionTypes';

import type {
  TransitionAnimationDriver,
  TransitionPhase,
} from './controllers/TransitionAnimationDriver';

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

  // --------------------------------------------
  // ENTRY TRANSITION
  // --------------------------------------------

  enter(): Promise<TransitionAnimationResult> {
    return this.execute('enter');
  }

  // --------------------------------------------
  // EXIT TRANSITION
  // --------------------------------------------

  exit(): Promise<TransitionAnimationResult> {
    return this.execute('exit');
  }

  // --------------------------------------------
  // EXECUTE TRANSITION
  // --------------------------------------------

  private async execute(
    phase: TransitionPhase,
  ): Promise<TransitionAnimationResult> {

    if (this.config.enabled === false) {
      return { finished: true };
    }

    const animationConfig = this.config[phase];

    if (
      !animationConfig ||
      animationConfig.enabled === false ||
      animationConfig.type === 'none'
    ) {
      return { finished: true };
    }

    if (this.active) {
      return {
        finished: false,
        cancelled: true,
        reason: 'Another transition is already running.',
      };
    }

    this.active = true;

    const currentExecutionId = ++this.executionId;

    try {
      const result = await this.driver.animate(
        phase,
        animationConfig,
      );

      if (currentExecutionId !== this.executionId) {
        return {
          finished: false,
          cancelled: true,
          reason: 'Transition was cancelled.',
        };
      }

      return result;

    } catch (error) {
      if (currentExecutionId !== this.executionId) {
        return {
          finished: false,
          cancelled: true,
          reason: 'Transition was cancelled.',
        };
      }

      return {
        finished: false,
        reason: error instanceof Error
          ? error.message
          : String(error),
      };

    } finally {
      if (currentExecutionId === this.executionId) {
        this.active = false;
      }
    }
  }

  // --------------------------------------------
  // CANCEL TRANSITION
  // --------------------------------------------

  cancel(): void {
    if (!this.active) return;

    this.executionId++;
    this.active = false;

    this.driver.cancel();
  }
}
