
import type { IModalResultHandler } from '../contracts/IModalResultHandler';

import type { ModalId } from '../models/ModalId';
import type { ModalResult } from '../models/ModalResult';

import { ModalError } from '../errors/ModalError';

interface PendingModalResult<TResult = any> {
  readonly promise: Promise<ModalResult<TResult>>;
  readonly resolve: ( result: ModalResult<TResult> ) => void;
  readonly reject: (error: Error) => void;
  settled: boolean;
}

export class ModalResultHandler implements IModalResultHandler {
  private readonly pendingResults = new Map<
    ModalId,
    PendingModalResult<any>
  >();

  /**
   * Registers a pending result handler.
   */
  register<TResult = unknown>(
    modalId: ModalId,
  ): Promise<ModalResult<TResult>> {
    if (this.pendingResults.has(modalId)) {
      throw new ModalError(
        `A result handler already exists for modal "${modalId}".`,
        'MODAL_ALREADY_OPEN',
        {
          modalId,
          operation: 'registerResult',
        },
      );
    }

    let resolvePromise!: (
      result: ModalResult<TResult>,
    ) => void;

    let rejectPromise!: (error: Error) => void;

    const promise = new Promise<ModalResult<TResult>>(
      (resolve, reject) => {
        resolvePromise = resolve;
        rejectPromise = reject;
      },
    );

    const pending: PendingModalResult<TResult> = {
      promise,
      resolve: resolvePromise,
      reject: rejectPromise,
      settled: false,
    };

    this.pendingResults.set(modalId, pending);

    return promise;
  }

  /**
   * Resolves a pending modal operation.
   */
  resolve<TResult = unknown>(
    result: ModalResult<TResult>,
  ): void {
    const pending = this.pendingResults.get(result.modalId);

    if (!pending || pending.settled) {
      return;
    }

    pending.settled = true;

    this.pendingResults.delete(result.modalId);

    pending.resolve(result);
  }

  /**
   * Rejects a pending modal operation.
   */
  reject(
    modalId: ModalId,
    error: Error,
  ): void {
    const pending = this.pendingResults.get(modalId);

    if (!pending || pending.settled) {
      return;
    }

    pending.settled = true;

    this.pendingResults.delete(modalId);

    pending.reject(error);
  }

  /**
   * Checks whether a pending handler exists.
   */
  hasPending(modalId: ModalId): boolean {
    return this.pendingResults.has(modalId);
  }

  /**
   * Removes a pending handler.
   * The promise is always settled before removal.
   */
  remove(
    modalId: ModalId,
    error?: Error,
  ): void {
    const pending = this.pendingResults.get(modalId);

    if (!pending || pending.settled) {
      return;
    }

    pending.settled = true;

    this.pendingResults.delete(modalId);

    pending.reject(
      error ??
        new ModalError(
          `Modal "${modalId}" result handler was removed.`,
          'MODAL_OPERATION_FAILED',
          {
            modalId,
            operation: 'removeResult',
          },
        ),
    );
  }

  /**
   * Rejects and removes all pending handlers.
   */
  clear(error?: Error): void {
    const removalError =
      error ??
      new ModalError(
        'All pending modal result handlers were cleared.',
        'MODAL_OPERATION_FAILED',
        {
          operation: 'clearResults',
        },
      );

    for (const [modalId, pending] of this.pendingResults) {
      if (pending.settled) {
        continue;
      }

      pending.settled = true;

      pending.reject(removalError);

      this.pendingResults.delete(modalId);
    }
  }

  /**
   * Returns the number of pending result handlers.
   */
  size(): number {
    return this.pendingResults.size;
  }
}


// const pending: PendingModalResult<TResult> = {
//   promise,
//   resolve: resolvePromise,
//   reject: rejectPromise,
//   settled: false,
// };

// this.pendingResults.set(modalId, pending);