// import type { TransitionAnimationConfig } from '../TransitionConfig';
// import type { TransitionAnimationResult } from '../TransitionTypes';

// import type {
//   TransitionAnimationDriver,
//   TransitionPhase,
// } from '../../controllers/TransitionAnimationDriver';

// export class WebTransitionDriver implements TransitionAnimationDriver {
//   private readonly element: HTMLElement;
//   private activeAnimation?: Animation;
//   private cancelRequested = false;

//   constructor(element: HTMLElement) {
//     this.element = element;
//   }

//   async animate(
//     phase: TransitionPhase,
//     config: TransitionAnimationConfig,
//   ): Promise<TransitionAnimationResult> {
//     if (
//       config.enabled === false ||
//       config.type === 'none'
//     ) {
//       return { finished: true };
//     }

//     if (config.type === 'custom') {
//       return {
//         finished: false,
//         reason: 'Custom transitions are not supported by WebTransitionDriver.',
//       };
//     }

//     if (this.activeAnimation) {
//       return {
//         finished: false,
//         cancelled: true,
//         reason: 'Another animation is already running.',
//       };
//     }

//     const keyframes = this.getKeyframes(phase, config);

//     if (keyframes.length === 0) {
//       return { finished: true };
//     }

//     this.cancelRequested = false;

//     let animation: Animation | undefined;

//     try {
//       animation = this.element.animate(keyframes, {
//         duration: config.duration ?? 300,
//         delay: config.delay ?? 0,
//         easing: this.getEasing(config.easing),
//         fill: 'both',
//       });

//       this.activeAnimation = animation;

//       await animation.finished;

//       if (this.cancelRequested) {
//         return {
//           finished: false,
//           cancelled: true,
//           reason: 'Animation was cancelled.',
//         };
//       }

//       // Preserve the final animated styles on the element.
//       animation.commitStyles();
//       animation.cancel();

//       return { finished: true };
//     } catch (error) {
//       if (this.cancelRequested || error instanceof DOMException) {
//         return {
//           finished: false,
//           cancelled: true,
//           reason: 'Animation was cancelled.',
//         };
//       }

//       return {
//         finished: false,
//         reason:
//           error instanceof Error
//             ? error.message
//             : String(error),
//       };
//     } finally {
//       if (this.activeAnimation === animation) {
//         this.activeAnimation = undefined;
//       }
//     }
//   }

//   cancel(): void {
//     if (!this.activeAnimation) return;

//     this.cancelRequested = true;
//     this.activeAnimation.cancel();
//     this.activeAnimation = undefined;
//   }

//   private getKeyframes(
//     phase: TransitionPhase,
//     config: TransitionAnimationConfig,
//   ): Keyframe[] {
//     const isSlide = config.type === 'slide';
//     const isFade =
//       config.type === 'fade' || config.opacity === true;

//     if (!isSlide && !isFade) {
//       return [];
//     }

//     const offset = isSlide
//       ? this.getOffset(config.direction)
//       : 'translate3d(0, 0, 0)';

//     const fromTransform =
//       phase === 'enter'
//         ? offset
//         : 'translate3d(0, 0, 0)';

//     const toTransform =
//       phase === 'enter'
//         ? 'translate3d(0, 0, 0)'
//         : offset;

//     const fromOpacity = phase === 'enter' ? 0 : 1;
//     const toOpacity = phase === 'enter' ? 1 : 0;

//     const from: Keyframe = {};
//     const to: Keyframe = {};

//     if (isSlide) {
//       from.transform = fromTransform;
//       to.transform = toTransform;
//     }

//     if (isFade) {
//       from.opacity = fromOpacity;
//       to.opacity = toOpacity;
//     }

//     return [from, to];
//   }

//   private getOffset(
//     direction: TransitionAnimationConfig['direction'],
//   ): string {
//     const rect = this.element.getBoundingClientRect();

//     switch (direction) {
//       case 'left':
//         return `translate3d(${-rect.width}px, 0, 0)`;

//       case 'right':
//         return `translate3d(${rect.width}px, 0, 0)`;

//       case 'up':
//         return `translate3d(0, ${-rect.height}px, 0)`;

//       case 'down':
//         return `translate3d(0, ${rect.height}px, 0)`;

//       default:
//         return 'translate3d(0, 0, 0)';
//     }
//   }

//   private getEasing(
//     easing: TransitionAnimationConfig['easing'],
//   ): string {
//     switch (easing) {
//       case 'linear':
//         return 'linear';

//       case 'easeIn':
//         return 'ease-in';

//       case 'easeOut':
//         return 'ease-out';

//       case 'easeInOut':
//         return 'ease-in-out';

//       case 'cubicIn':
//         return 'cubic-bezier(0.55, 0.055, 0.675, 0.19)';

//       case 'cubicOut':
//         return 'cubic-bezier(0.215, 0.61, 0.355, 1)';

//       case 'cubicInOut':
//         return 'cubic-bezier(0.645, 0.045, 0.355, 1)';

//       default:
//         return 'ease-in-out';
//     }
//   }
// }