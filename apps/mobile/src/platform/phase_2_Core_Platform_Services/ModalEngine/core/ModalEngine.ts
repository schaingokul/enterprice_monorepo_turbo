import type { IModalEngine } from '../contracts/IModalEngine';
import type { IModalRegistry } from '../contracts/IModalRegistry';
import type { IModalStackManager } from '../contracts/IModalStackManager';
import type { IModalResultHandler } from '../contracts/IModalResultHandler';

import type { ModalId } from '../models/ModalId';
import type { ModalRequest } from '../models/ModalRequest';
import type {
  ModalDismissReason,
  ModalResult,
} from '../models/ModalResult';

import { INITIAL_MODAL_STATE } from '../models/ModalState';

import { ModalError } from '../errors/ModalError';

import type { ModalLifecycle } from './ModalLifecycle';
import type { ModalRenderer } from './ModalRenderer';
import { ModalStack } from '../models';

// ======================================================
// DEPENDENCIES
// ======================================================

export interface ModalEngineDependencies {
  readonly renderer: ModalRenderer;
  readonly registry: IModalRegistry;
  readonly stackManager: IModalStackManager;
  readonly resultHandler: IModalResultHandler;
  readonly lifecycle: ModalLifecycle;
}

// ======================================================
// MODAL ENGINE
// ======================================================

export class ModalEngine implements IModalEngine {

  readonly name = 'modal';

  /**
   * Tracks ongoing presentation operations.
   */
  private readonly presentationTasks = new Map<
    ModalId,
    Promise<void>
  >();

  /**
   * Prevents multiple completion operations on the same modal.
   */
  private readonly completing = new Set<ModalId>();

  /**
   * Constructor
   */
  constructor(
    private readonly dependencies: ModalEngineDependencies,
  ) {}

  // ======================================================
  // INITIALIZATION
  // ======================================================

  async initialize(): Promise<void> {
    console.log('[ModalEngine] Initializing...');

    console.log('[ModalEngine] Initialized successfully.');
  }

  // ======================================================
  // OPEN MODAL
  // ======================================================

  /**
   * Opens a modal and waits for its final result.
   */
  async open<TResult = unknown>(
    request: ModalRequest,
  ): Promise<ModalResult<TResult>> {

    this.validateRequest(request);

    const modalId = request.id;

    if (this.isOpen(modalId)) {
      throw new ModalError(
        `Modal "${modalId}" is already open.`,
        'MODAL_ALREADY_OPEN',
        {
          modalId,
          operation: 'open',
        },
      );
    }

    const resultPromise =
      this.dependencies.resultHandler.register<TResult>(
        modalId,
      );

    try {
      this.dependencies.stackManager.push({
        request,
        state: INITIAL_MODAL_STATE,
        openedAt: Date.now(),
      });

      this.dependencies.lifecycle.beginOpening(request);

      const presentationTask = this.presentModal(request);

      this.presentationTasks.set(
        modalId,
        presentationTask,
      );

      void presentationTask.finally(() => {
        if (
          this.presentationTasks.get(modalId) ===
          presentationTask
        ) {
          this.presentationTasks.delete(modalId);
        }
      }).catch(() => undefined);

    } catch (error) {

      this.dependencies.stackManager.remove(modalId);

      if (this.dependencies.resultHandler.hasPending(modalId)) {
        this.dependencies.resultHandler.reject(
          modalId,
          this.toError(error),
        );
      }
    }

    return resultPromise;
  }

  // ======================================================
  // CONFIRM
  // ======================================================

  /**
   * Confirms a modal with result data.
   */
  async confirm<TResult = unknown>(
    modalId: ModalId,
    data: TResult,
  ): Promise<void> {

    const result: ModalResult<TResult> = {
      modalId,
      outcome: 'confirmed',
      data,
    };

    await this.completeModal(modalId, result);
  }

  // ======================================================
  // CANCEL
  // ======================================================

  /**
   * Cancels a modal.
   */
  async cancel(modalId: ModalId): Promise<void> {

    const result: ModalResult = {
      modalId,
      outcome: 'cancelled',
    };

    await this.completeModal(modalId, result);
  }

  // ======================================================
  // DISMISS
  // ======================================================

  /**
   * Dismisses a modal with a specific reason.
   */
  async dismiss(
    modalId: ModalId,
    reason: ModalDismissReason,
  ): Promise<void> {

    const result: ModalResult = {
      modalId,
      outcome: 'dismissed',
      reason,
    };

    await this.completeModal(modalId, result);
  }

  // ======================================================
  // CLOSE ALL
  // ======================================================

  /**
   * Closes all active modals, starting with the topmost.
   */
  async closeAll(): Promise<void> {

    const entries = [
      ...this.dependencies.stackManager.getStack().entries,
    ].reverse();

    for (const entry of entries) {
      await this.dismiss(
        entry.request.id,
        'programmatic',
      );
    }
  }

  // ======================================================
  // STATUS
  // ======================================================

  /**
   * Checks whether a modal is currently in the stack.
   */
  isOpen(modalId: ModalId): boolean {
    return this.dependencies.stackManager.has(modalId);
  }

  /**
   * Returns the current modal stack.
   */
  getStack(): ModalStack {
    return this.dependencies.stackManager.getStack();
  }

  // ======================================================
  // PRESENT MODAL
  // ======================================================

  /**
   * Presents the modal through the renderer.
   */
  private async presentModal(
    request: ModalRequest,
  ): Promise<void> {

    const modalId = request.id;

    try {
      await this.dependencies.renderer.present(request);

      if (!this.isOpen(modalId)) {
        return;
      }

      const currentState =
        this.dependencies.lifecycle.getState(modalId);

      if (currentState?.lifecycle !== 'opening') {
        return;
      }

      this.dependencies.lifecycle.markOpened(modalId);

      const openState =
        this.dependencies.lifecycle.getState(modalId);

      if (!openState) {
        throw new ModalError(
          `Unable to retrieve opened state for "${modalId}".`,
          'MODAL_OPERATION_FAILED',
          {
            modalId,
            operation: 'presentation',
          },
        );
      }

      await this.dependencies.renderer.update(
        modalId,
        openState,
      );

    } catch (error) {

      // Attempt to clean up a partially completed presentation.
      if (this.dependencies.renderer.isPresented(modalId)) {
        try {
          await this.dependencies.renderer.dismiss(modalId);
        } catch {
          // Preserve the original presentation error.
        }
      }

      this.dependencies.stackManager.remove(modalId);

      if (this.dependencies.resultHandler.hasPending(modalId)) {
        this.dependencies.resultHandler.reject(
          modalId,
          this.toError(error),
        );
      }
    }
  }

  // ======================================================
  // COMPLETE MODAL
  // ======================================================

  /**
   * Completes the modal lifecycle and delivers its result.
   */
  private async completeModal(
    modalId: ModalId,
    result: ModalResult,
  ): Promise<void> {

    if (this.completing.has(modalId)) {
      throw new ModalError(
        `Modal "${modalId}" is already being completed.`,
        'MODAL_OPERATION_FAILED',
        {
          modalId,
          operation: 'complete',
        },
      );
    }

    this.completing.add(modalId);

    try {

      // Wait for an ongoing presentation operation.
      const presentationTask =
        this.presentationTasks.get(modalId);

      if (presentationTask) {
        await presentationTask;
      }

      const entry =
        this.dependencies.stackManager.get(modalId);

      if (!entry) {
        throw new ModalError(
          `Modal "${modalId}" is not active.`,
          'MODAL_NOT_OPEN',
          {
            modalId,
            operation: 'complete',
          },
        );
      }

      if (!this.dependencies.resultHandler.hasPending(modalId)) {
        throw new ModalError(
          `No pending result handler for "${modalId}".`,
          'MODAL_OPERATION_FAILED',
          {
            modalId,
            operation: 'complete',
          },
        );
      }

      // Continue an existing closing operation when retrying.
      const currentState =
        this.dependencies.lifecycle.getState(modalId);

      if (!currentState) {
        throw new ModalError(
          `Lifecycle state not found for "${modalId}".`,
          'MODAL_OPERATION_FAILED',
          {
            modalId,
            operation: 'complete',
          },
        );
      }

      if (currentState.lifecycle !== 'closing') {
        this.dependencies.lifecycle.beginClosing(modalId);
      }

      const closingState =
        this.dependencies.lifecycle.getState(modalId);

      if (!closingState) {
        throw new ModalError(
          `Unable to retrieve closing state for "${modalId}".`,
          'MODAL_OPERATION_FAILED',
          {
            modalId,
            operation: 'complete',
          },
        );
      }

      // Update the UI with the closing state.
      await this.dependencies.renderer.update(
        modalId,
        closingState,
      );

      // Dismiss through the renderer.
      await this.dependencies.renderer.dismiss(modalId);

      // Publish final lifecycle events.
      this.dependencies.lifecycle.markClosed(
        modalId,
        result,
      );

      // Remove from stack after successful dismissal.
      this.dependencies.stackManager.remove(modalId);

      // Resolve the original open() promise.
      this.dependencies.resultHandler.resolve(result);

    } catch (error) {

      /*
       * Preserve the stack entry and pending result.
       * This allows the caller to retry completion.
       *
       * Do not remove a modal that may still be visible.
       */

      throw error;

    } finally {
      this.completing.delete(modalId);
    }
  }

  // ======================================================
  // VALIDATION
  // ======================================================

  /**
   * Validates a modal request before opening.
   */
  private validateRequest(request: ModalRequest): void {

    if (request.content.type !== 'registered') {
      return;
    }

    const componentKey = request.content.componentKey;

    const definition = this.dependencies.registry.get(
      componentKey,
    );

    if (!definition) {
      throw new ModalError(
        `Modal component "${componentKey}" is not registered.`,
        'MODAL_NOT_FOUND',
        {
          modalId: request.id,
          componentKey,
          operation: 'validate',
        },
      );
    }

    if (
      definition.validateProps &&
      !definition.validateProps(request.content.props)
    ) {
      throw new ModalError(
        `Invalid props for modal "${componentKey}".`,
        'MODAL_REGISTRATION_FAILED',
        {
          modalId: request.id,
          componentKey,
          operation: 'validate',
        },
      );
    }
  }

  // ======================================================
  // ERROR HANDLING
  // ======================================================

  /**
   * Normalizes unknown errors.
   */
  private toError(error: unknown): Error {
    return error instanceof Error
      ? error
      : new Error(String(error));
  }

  // ======================================================
  // DISPOSAL
  // ======================================================

  /**
   * Disposes the ModalEngine.
   */
  async dispose(): Promise<void> {

    console.log('[ModalEngine] Disposing...');

    await this.closeAll();

    this.presentationTasks.clear();
    this.completing.clear();

    console.log('[ModalEngine] Disposed successfully.');
  }
}


// import type { IModalEngine } from '../contracts/IModalEngine';
// import type { IModalRegistry } from '../contracts/IModalRegistry';
// import type { IModalStackManager } from '../contracts/IModalStackManager';
// import type { IModalResultHandler } from '../contracts/IModalResultHandler';

// import type { ModalId } from '../models/ModalId';
// import type { ModalRequest } from '../models/ModalRequest';
// import type {
//   ModalDismissReason,
//   ModalResult,
// } from '../models/ModalResult';

// import { INITIAL_MODAL_STATE } from '../models/ModalState';

// import { ModalError } from '../errors/ModalError';

// import type { ModalLifecycle } from './ModalLifecycle';
// import type { ModalRenderer } from './ModalRenderer';

// export interface ModalEngineDependencies {
//   readonly renderer: ModalRenderer;
//   readonly registry: IModalRegistry;
//   readonly stackManager: IModalStackManager;
//   readonly resultHandler: IModalResultHandler;
//   readonly lifecycle: ModalLifecycle;
// }

// export class ModalEngine implements IModalEngine {
//   /**
//    * Tracks ongoing presentation operations.
//    */
//   private readonly presentationTasks = new Map<
//     ModalId,
//     Promise<void>
//   >();

//   /**
//    * Prevents multiple completion operations on the same modal.
//    */
//   private readonly completing = new Set<ModalId>();

//   constructor(
//     private readonly dependencies: ModalEngineDependencies,
//   ) {}

//   /**
//    * Opens a modal and waits for its final result.
//    */
//   async open<TResult = unknown>(
//     request: ModalRequest,
//   ): Promise<ModalResult<TResult>> {
//     this.validateRequest(request);

//     const modalId = request.id;

//     if (this.isOpen(modalId)) {
//       throw new ModalError(
//         `Modal "${modalId}" is already open.`,
//         'MODAL_ALREADY_OPEN',
//         {
//           modalId,
//           operation: 'open',
//         },
//       );
//     }

//     const resultPromise =
//       this.dependencies.resultHandler.register<TResult>(
//         modalId,
//       );

//     try {
//       this.dependencies.stackManager.push({
//         request,
//         state: INITIAL_MODAL_STATE,
//         openedAt: Date.now(),
//       });

//       this.dependencies.lifecycle.beginOpening(request);

//       const presentationTask = this.presentModal(request);

//       this.presentationTasks.set(
//         modalId,
//         presentationTask,
//       );

//       void presentationTask.finally(() => {
//         if (
//           this.presentationTasks.get(modalId) ===
//           presentationTask
//         ) {
//           this.presentationTasks.delete(modalId);
//         }
//       }).catch(() => undefined);
//     } catch (error) {
//       this.dependencies.stackManager.remove(modalId);

//       if (this.dependencies.resultHandler.hasPending(modalId)) {
//         this.dependencies.resultHandler.reject(
//           modalId,
//           this.toError(error),
//         );
//       }
//     }

//     return resultPromise;
//   }

//   /**
//    * Confirms a modal with result data.
//    */
//   async confirm<TResult = unknown>(
//     modalId: ModalId,
//     data: TResult,
//   ): Promise<void> {
//     const result: ModalResult<TResult> = {
//       modalId,
//       outcome: 'confirmed',
//       data,
//     };

//     await this.completeModal(modalId, result);
//   }

//   /**
//    * Cancels a modal.
//    */
//   async cancel(modalId: ModalId): Promise<void> {
//     const result: ModalResult = {
//       modalId,
//       outcome: 'cancelled',
//     };

//     await this.completeModal(modalId, result);
//   }

//   /**
//    * Dismisses a modal with a specific reason.
//    */
//   async dismiss(
//     modalId: ModalId,
//     reason: ModalDismissReason,
//   ): Promise<void> {
//     const result: ModalResult = {
//       modalId,
//       outcome: 'dismissed',
//       reason,
//     };

//     await this.completeModal(modalId, result);
//   }

//   /**
//    * Closes all active modals, starting with the topmost.
//    */
//   async closeAll(): Promise<void> {
//     const entries = [
//       ...this.dependencies.stackManager.getStack().entries,
//     ].reverse();

//     for (const entry of entries) {
//       await this.dismiss(
//         entry.request.id,
//         'programmatic',
//       );
//     }
//   }

//   /**
//    * Checks whether a modal is currently in the stack.
//    */
//   isOpen(modalId: ModalId): boolean {
//     return this.dependencies.stackManager.has(modalId);
//   }

//   /**
//    * Returns the current modal stack.
//    */
//   getStack() {
//     return this.dependencies.stackManager.getStack();
//   }

//   /**
//    * Presents the modal through the renderer.
//    */
//   private async presentModal(
//     request: ModalRequest,
//   ): Promise<void> {
//     const modalId = request.id;

//     try {
//       await this.dependencies.renderer.present(request);

//       if (!this.isOpen(modalId)) {
//         return;
//       }

//       const currentState =
//         this.dependencies.lifecycle.getState(modalId);

//       if (currentState?.lifecycle !== 'opening') {
//         return;
//       }

//       this.dependencies.lifecycle.markOpened(modalId);

//       const openState =
//         this.dependencies.lifecycle.getState(modalId);

//       if (!openState) {
//         throw new ModalError(
//           `Unable to retrieve opened state for "${modalId}".`,
//           'MODAL_OPERATION_FAILED',
//           {
//             modalId,
//             operation: 'presentation',
//           },
//         );
//       }

//       await this.dependencies.renderer.update(
//         modalId,
//         openState,
//       );
//     } catch (error) {
//       // Attempt to clean up a partially completed presentation.
//       if (this.dependencies.renderer.isPresented(modalId)) {
//         try {
//           await this.dependencies.renderer.dismiss(modalId);
//         } catch {
//           // Preserve the original presentation error.
//         }
//       }

//       this.dependencies.stackManager.remove(modalId);

//       if (this.dependencies.resultHandler.hasPending(modalId)) {
//         this.dependencies.resultHandler.reject(
//           modalId,
//           this.toError(error),
//         );
//       }
//     }
//   }

//   /**
//    * Completes the modal lifecycle and delivers its result.
//    */
//   private async completeModal(
//     modalId: ModalId,
//     result: ModalResult,
//   ): Promise<void> {
//     if (this.completing.has(modalId)) {
//       throw new ModalError(
//         `Modal "${modalId}" is already being completed.`,
//         'MODAL_OPERATION_FAILED',
//         {
//           modalId,
//           operation: 'complete',
//         },
//       );
//     }

//     this.completing.add(modalId);

//     try {
//       // Wait for an ongoing presentation operation.
//       const presentationTask =
//         this.presentationTasks.get(modalId);

//       if (presentationTask) {
//         await presentationTask;
//       }

//       const entry =
//         this.dependencies.stackManager.get(modalId);

//       if (!entry) {
//         throw new ModalError(
//           `Modal "${modalId}" is not active.`,
//           'MODAL_NOT_OPEN',
//           {
//             modalId,
//             operation: 'complete',
//           },
//         );
//       }

//       if (!this.dependencies.resultHandler.hasPending(modalId)) {
//         throw new ModalError(
//           `No pending result handler for "${modalId}".`,
//           'MODAL_OPERATION_FAILED',
//           {
//             modalId,
//             operation: 'complete',
//           },
//         );
//       }

//       // Continue an existing closing operation when retrying.
//       const currentState =
//         this.dependencies.lifecycle.getState(modalId);

//       if (!currentState) {
//         throw new ModalError(
//           `Lifecycle state not found for "${modalId}".`,
//           'MODAL_OPERATION_FAILED',
//           {
//             modalId,
//             operation: 'complete',
//           },
//         );
//       }

//       if (currentState.lifecycle !== 'closing') {
//         this.dependencies.lifecycle.beginClosing(modalId);
//       }

//       const closingState =
//         this.dependencies.lifecycle.getState(modalId);

//       if (!closingState) {
//         throw new ModalError(
//           `Unable to retrieve closing state for "${modalId}".`,
//           'MODAL_OPERATION_FAILED',
//           {
//             modalId,
//             operation: 'complete',
//           },
//         );
//       }

//       // Update the UI with the closing state.
//       await this.dependencies.renderer.update(
//         modalId,
//         closingState,
//       );

//       // Dismiss through the renderer.
//       await this.dependencies.renderer.dismiss(modalId);

//       // Publish final lifecycle events.
//       this.dependencies.lifecycle.markClosed(
//         modalId,
//         result,
//       );

//       // Remove from stack after successful dismissal.
//       this.dependencies.stackManager.remove(modalId);

//       // Resolve the original open() promise.
//       this.dependencies.resultHandler.resolve(result);
//     } catch (error) {
//       /*
//        * Preserve the stack entry and pending result.
//        * This allows the caller to retry completion.
//        *
//        * Do not remove a modal that may still be visible.
//        */
//       throw error;
//     } finally {
//       this.completing.delete(modalId);
//     }
//   }

//   /**
//    * Validates a modal request before opening.
//    */
//   private validateRequest(request: ModalRequest): void {
//     if (request.content.type !== 'registered') {
//       return;
//     }

//     const componentKey = request.content.componentKey;

//     const definition = this.dependencies.registry.get(
//       componentKey,
//     );

//     if (!definition) {
//       throw new ModalError(
//         `Modal component "${componentKey}" is not registered.`,
//         'MODAL_NOT_FOUND',
//         {
//           modalId: request.id,
//           componentKey,
//           operation: 'validate',
//         },
//       );
//     }

//     if (
//       definition.validateProps &&
//       !definition.validateProps(request.content.props)
//     ) {
//       throw new ModalError(
//         `Invalid props for modal "${componentKey}".`,
//         'MODAL_REGISTRATION_FAILED',
//         {
//           modalId: request.id,
//           componentKey,
//           operation: 'validate',
//         },
//       );
//     }
//   }

//   /**
//    * Normalizes unknown errors.
//    */
//   private toError(error: unknown): Error {
//     return error instanceof Error
//       ? error
//       : new Error(String(error));
//   }
// }


// // const modalEngine = new ModalEngine({
// //   renderer: modalRenderer,
// //   registry: modalRegistry,
// //   stackManager: modalManager,
// //   resultHandler: modalResultHandler,
// //   lifecycle: modalLifecycle,
// // });