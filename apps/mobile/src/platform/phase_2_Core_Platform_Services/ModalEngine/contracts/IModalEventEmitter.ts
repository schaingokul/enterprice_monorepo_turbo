import type { ModalId } from '../models/ModalId';
import type { ModalEvent } from '../models/ModalEvent';

export type ModalEventListener<
  TEvent extends ModalEvent = ModalEvent,
> = (event: TEvent) => void;

export interface IModalEventEmitter {
  /**
   * Subscribe to all modal lifecycle events.
   * Returns an unsubscribe function.
   */
  subscribe(
    listener: ModalEventListener,
  ): () => void;

  /**
   * Subscribe to a specific modal event type.
   */
  subscribeTo<TType extends ModalEvent['type']>(
    eventType: TType,
    listener: ModalEventListener<
      Extract<ModalEvent, { type: TType }>
    >,
  ): () => void;

  /**
   * Publish a modal lifecycle event.
   */
  emit(event: ModalEvent): void;

  /**
   * Remove listeners associated with a specific modal.
   */
  removeListeners(modalId: ModalId): void;

  /**
   * Remove all event subscriptions.
   */
  removeAllListeners(): void;
}


//  Usage example
// const unsubscribe = modalEventEmitter.subscribeTo(
//   'modal:opened',
//   (event) => {
//     console.log('Opened modal:', event.modalId);
//   },
// );

// // Remove this subscription when no longer needed.
// unsubscribe();