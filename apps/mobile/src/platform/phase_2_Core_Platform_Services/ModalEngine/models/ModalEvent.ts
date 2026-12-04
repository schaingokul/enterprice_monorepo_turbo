
import type { ModalId } from './ModalId';
import type { ModalRequest } from './ModalRequest';
import type { ModalResult } from './ModalResult';

export interface ModalEventBase {
  readonly modalId: ModalId;
  readonly timestamp: number;
}

export interface ModalOpeningEvent extends ModalEventBase {
  readonly type: 'modal:opening';
  readonly request: ModalRequest;
}

export interface ModalOpenedEvent extends ModalEventBase {
  readonly type: 'modal:opened';
}

export interface ModalClosingEvent extends ModalEventBase {
  readonly type: 'modal:closing';
}

export interface ModalClosedEvent extends ModalEventBase {
  readonly type: 'modal:closed';
  readonly result: ModalResult;
}

export interface ModalConfirmedEvent extends ModalEventBase {
  readonly type: 'modal:confirmed';
  readonly result: ModalResult;
}

export interface ModalCancelledEvent extends ModalEventBase {
  readonly type: 'modal:cancelled';
  readonly result: ModalResult;
}

export interface ModalDismissedEvent extends ModalEventBase {
  readonly type: 'modal:dismissed';
  readonly result: ModalResult;
}

export type ModalEvent =
  | ModalOpeningEvent
  | ModalOpenedEvent
  | ModalClosingEvent
  | ModalClosedEvent
  | ModalConfirmedEvent
  | ModalCancelledEvent
  | ModalDismissedEvent;


// Usage example
//   const event: ModalEvent = {
//   type: 'modal:opened',
//   modalId: createModalId('employee-details'),
//   timestamp: Date.now(),
// };

// function handleModalEvent(event: ModalEvent): void {
//   switch (event.type) {
//     case 'modal:opening':
//       console.log('Opening modal:', event.request.id);
//       break;

//     case 'modal:opened':
//       console.log('Modal opened:', event.modalId);
//       break;

//     case 'modal:closing':
//       console.log('Closing modal:', event.modalId);
//       break;

//     case 'modal:closed':
//       console.log('Modal closed:', event.result);
//       break;

//     case 'modal:confirmed':
//     case 'modal:cancelled':
//     case 'modal:dismissed':
//       console.log('Modal outcome:', event.result);
//       break;
//   }
// }