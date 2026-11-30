
import {
  cancelAnimation,
  Easing,
  runOnJS,
  withDelay,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import type {
  TransitionAnimationConfig,
} from '../../TransitionConfig';

import type {
  TransitionAnimationResult,
  TransitionDirection,
  TransitionEasing,
} from '../../TransitionTypes';

import type {
  TransitionAnimationDriver,
  TransitionPhase,
} from '../../controllers/TransitionAnimationDriver';

export interface ReanimatedTransitionValues {
  translateX: SharedValue<number>;
  translateY: SharedValue<number>;
  opacity: SharedValue<number>;
}

export interface TransitionDimensions {
  width: number;
  height: number;
}

export class ReanimatedTransitionDriver
  implements TransitionAnimationDriver {

  constructor(
    private readonly values: ReanimatedTransitionValues,
    private readonly dimensions: TransitionDimensions,
  ) {}

  async animate(
    phase: TransitionPhase,
    config: TransitionAnimationConfig,
  ): Promise<TransitionAnimationResult> {

    if (
      config.enabled === false ||
      config.type === 'none'
    ) {
      return { finished: true };
    }

    if (config.type === 'custom') {
      return {
        finished: false,
        reason: 'Custom animations are not supported by the Reanimated driver.',
      };
    }

    const animations: Promise<boolean>[] = [];

    // ------------------------------------------
    // SLIDE
    // ------------------------------------------

    if (config.type === 'slide') {
      const offset = this.getOffset(
        config.direction ?? 'right',
      );

      if (phase === 'enter') {
        this.values.translateX.value = offset.x;
        this.values.translateY.value = offset.y;
      }

      if (offset.x !== 0) {
        animations.push(
          this.animateValue(
            this.values.translateX,
            phase === 'enter' ? 0 : offset.x,
            config,
          ),
        );
      } else {
        this.values.translateX.value = 0;
      }

      if (offset.y !== 0) {
        animations.push(
          this.animateValue(
            this.values.translateY,
            phase === 'enter' ? 0 : offset.y,
            config,
          ),
        );
      } else {
        this.values.translateY.value = 0;
      }
    }

    // ------------------------------------------
    // FADE
    // ------------------------------------------

    if (
      config.type === 'fade' ||
      config.opacity === true
    ) {
      if (phase === 'enter') {
        this.values.opacity.value = 0;
      }

      animations.push(
        this.animateValue(
          this.values.opacity,
          phase === 'enter' ? 1 : 0,
          config,
        ),
      );
    }

    if (animations.length === 0) {
      return { finished: true };
    }

    // ------------------------------------------
    // WAIT FOR ANIMATIONS
    // ------------------------------------------

    const results = await Promise.all(animations);

    const finished = results.every(
      result => result === true,
    );

    return finished
      ? { finished: true }
      : {
          finished: false,
          cancelled: true,
          reason: 'Animation was interrupted or cancelled.',
        };
  }

  // --------------------------------------------
  // ANIMATE SHARED VALUE
  // --------------------------------------------

  private animateValue(
    value: SharedValue<number>,
    target: number,
    config: TransitionAnimationConfig,
  ): Promise<boolean> {

    const duration = Math.max(
      0,
      config.duration ?? 300,
    );

    const delay = Math.max(
      0,
      config.delay ?? 0,
    );

    const easing = this.getEasing(config.easing);

    return new Promise<boolean>(resolve => {
      const animation = withTiming(
        target,
        {
          duration,
          easing,
        },
        finished => {
          'worklet';
          runOnJS(resolve)(finished === true);
        },
      );

      value.value = delay > 0
        ? withDelay(delay, animation)
        : animation;
    });
  }

  // --------------------------------------------
  // SLIDE OFFSET
  // --------------------------------------------

  private getOffset(
    direction: TransitionDirection,
  ): { x: number; y: number } {

    switch (direction) {
      case 'left':
        return {
          x: -this.dimensions.width,
          y: 0,
        };

      case 'right':
        return {
          x: this.dimensions.width,
          y: 0,
        };

      case 'up':
        return {
          x: 0,
          y: -this.dimensions.height,
        };

      case 'down':
        return {
          x: 0,
          y: this.dimensions.height,
        };

      default:
        return {
          x: this.dimensions.width,
          y: 0,
        };
    }
  }

  // --------------------------------------------
  // EASING
  // --------------------------------------------

  private getEasing(easing?: TransitionEasing) {
    switch (easing) {
      case 'linear':
        return Easing.linear;

      case 'easeIn':
        return Easing.in(Easing.quad);

      case 'easeOut':
        return Easing.out(Easing.quad);

      case 'easeInOut':
        return Easing.inOut(Easing.quad);

      case 'cubicIn':
        return Easing.in(Easing.cubic);

      case 'cubicOut':
        return Easing.out(Easing.cubic);

      case 'cubicInOut':
        return Easing.inOut(Easing.cubic);

      default:
        return Easing.out(Easing.cubic);
    }
  }

  // --------------------------------------------
  // CANCEL
  // --------------------------------------------

  cancel(): void {
    cancelAnimation(this.values.translateX);
    cancelAnimation(this.values.translateY);
    cancelAnimation(this.values.opacity);
  }
}
