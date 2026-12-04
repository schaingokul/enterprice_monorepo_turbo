import type { ModalId } from '../models/ModalId';
import type { ModalResult } from '../models/ModalResult';

export interface IModalResultHandler {
  /**
   * Registers a pending result handler for a modal.
   * Rejects if a handler is already registered for the modal ID.
   */
  register<TResult = unknown>(
    modalId: ModalId,
  ): Promise<ModalResult<TResult>>;

  /**
   * Resolves a pending modal operation with its final result.
   * Does nothing if no pending handler exists.
   */
  resolve<TResult = unknown>(
    result: ModalResult<TResult>,
  ): void;

  /**
   * Rejects a pending modal operation when an error occurs.
   */
  reject(
    modalId: ModalId,
    error: Error,
  ): void;

  /**
   * Checks whether a modal has a pending result handler.
   */
  hasPending(modalId: ModalId): boolean;

  /**
   * Removes a pending result handler.
   * Must settle its promise before removal.
   */
  remove(modalId: ModalId, error?: Error): void;

  /**
   * Rejects and removes all pending result handlers.
   */
  clear(error?: Error): void;
}


// Usage example
// const resultPromise = resultHandler.register<{
//   employeeId: string;
// }>(modalId);

// // When the user confirms:
// resultHandler.resolve({
//   modalId,
//   outcome: 'confirmed',
//   data: {
//     employeeId: 'EMP001',
//   },
// });

// const result = await resultPromise;

// if (result.outcome === 'confirmed') {
//   console.log(result.data.employeeId);
// }