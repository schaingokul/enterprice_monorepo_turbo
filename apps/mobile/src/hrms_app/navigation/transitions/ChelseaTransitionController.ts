
// import type {
//   TransitionAnimationResult,
//   TransitionScreenController,
// } from '../../../platform/phase_2_Core_Platform_Services/navigation/transitions';

// /**
//  * Imperative methods exposed by Chelsea's EntranceTemplate.
//  */
// export interface ChelseaAnimationRef {
//   enter: () => void;
//   exit: (callback?: () => void) => void;
//   cancel: () => void;
// }

// export class ChelseaTransitionController
//   implements TransitionScreenController
// {
//   private animationRef?: ChelseaAnimationRef;

//   private enterResolver?: (
//     result: TransitionAnimationResult,
//   ) => void;

//   private exitResolver?: (
//     result: TransitionAnimationResult,
//   ) => void;

//   private cancelled = false;

//   /**
//    * Connect the mounted Chelsea screen animation.
//    */
//   attach(ref: ChelseaAnimationRef): void {
//     this.animationRef = ref;
//     this.cancelled = false;
//   }

//   /**
//    * Disconnect the animation template.
//    */
//   detach(): void {
//     this.cancel();
//     this.animationRef = undefined;
//   }

//   /**
//    * Notify the controller that entrance animation completed.
//    * Called from ChelseaChatScreen's onEntranceComplete.
//    */
//   notifyEnterComplete(finished = true): void {
//     const resolve = this.enterResolver;
//     this.enterResolver = undefined;

//     resolve?.({
//       finished: finished && !this.cancelled,
//       cancelled: this.cancelled || !finished,
//       reason: this.cancelled ? 'Entrance animation cancelled' : undefined,
//     });
//   }

//   /**
//    * Execute entrance animation.
//    */
//   enter(): Promise<TransitionAnimationResult> {
//     if (!this.animationRef) {
//       return Promise.resolve({
//         finished: false,
//         cancelled: true,
//         reason: 'Chelsea animation ref is not attached',
//       });
//     }

//     this.cancelled = false;

//     return new Promise(resolve => {
//       this.enterResolver?.({
//         finished: false,
//         cancelled: true,
//         reason: 'Previous entrance animation superseded',
//       });

//       this.enterResolver = resolve;

//       try {
//         this.animationRef?.enter();
//       } catch (error) {
//         this.enterResolver = undefined;

//         resolve({
//           finished: false,
//           reason:
//             error instanceof Error
//               ? error.message
//               : 'Entrance animation failed',
//         });
//       }
//     });
//   }

//   /**
//    * Execute exit animation.
//    */
//   exit(): Promise<TransitionAnimationResult> {
//     if (!this.animationRef) {
//       return Promise.resolve({
//         finished: false,
//         cancelled: true,
//         reason: 'Chelsea animation ref is not attached',
//       });
//     }

//     this.cancelled = false;

//     return new Promise(resolve => {
//       this.exitResolver?.({
//         finished: false,
//         cancelled: true,
//         reason: 'Previous exit animation superseded',
//       });

//       this.exitResolver = resolve;

//       try {
//         this.animationRef?.exit(() => {
//           const currentResolver = this.exitResolver;
//           this.exitResolver = undefined;

//           currentResolver?.({
//             finished: !this.cancelled,
//             cancelled: this.cancelled,
//             reason: this.cancelled ? 'Exit animation cancelled' : undefined,
//           });
//         });
//       } catch (error) {
//         this.exitResolver = undefined;

//         resolve({
//           finished: false,
//           reason:
//             error instanceof Error
//               ? error.message
//               : 'Exit animation failed',
//         });
//       }
//     });
//   }

//   /**
//    * Stop active animations and resolve pending operations.
//    */
//   cancel(): void {
//     this.cancelled = true;

//     const enterResolver = this.enterResolver;
//     const exitResolver = this.exitResolver;

//     this.enterResolver = undefined;
//     this.exitResolver = undefined;

//     this.animationRef?.cancel();

//     enterResolver?.({
//       finished: false,
//       cancelled: true,
//       reason: 'Animation cancelled',
//     });

//     exitResolver?.({
//       finished: false,
//       cancelled: true,
//       reason: 'Animation cancelled',
//     });
//   }
// }
