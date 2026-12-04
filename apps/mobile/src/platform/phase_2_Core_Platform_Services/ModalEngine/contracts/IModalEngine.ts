

import type { Engine } from '../../../engineRegister/Engine';

import type { ModalId } from '../models/ModalId';
import type { ModalRequest } from '../models/ModalRequest';
import type {
  ModalResult,
  ModalDismissReason,
} from '../models/ModalResult';
import type { ModalStack } from '../models/ModalStack';

export interface IModalEngine
  extends Omit<Engine, 'initialize'> {

  readonly name: string;

  /**
   * Initializes the ModalEngine.
   */
  initialize(): Promise<void>;

  /**
   * Opens a modal and returns its eventual result.
   */
  open<TResult = unknown>(
    request: ModalRequest,
  ): Promise<ModalResult<TResult>>;

  /**
   * Confirms a modal with result data.
   */
  confirm<TResult = unknown>(
    modalId: ModalId,
    data: TResult,
  ): Promise<void>;

  /**
   * Cancels a modal.
   */
  cancel(modalId: ModalId): Promise<void>;

  /**
   * Dismisses a modal with a specific reason.
   */
  dismiss(
    modalId: ModalId,
    reason: ModalDismissReason,
  ): Promise<void>;

  /**
   * Closes all active modals.
   */
  closeAll(): Promise<void>;

  /**
   * Returns the current modal stack.
   */
  getStack(): ModalStack;

  /**
   * Checks whether a modal is currently active.
   */
  isOpen(modalId: ModalId): boolean;

  /**
   * Disposes the ModalEngine.
   */
  dispose(): Promise<void>;
}

// import type { ModalId } from '../models/ModalId';
// import type { ModalRequest } from '../models/ModalRequest';
// import type { ModalResult, ModalDismissReason } from '../models/ModalResult';
// import type { ModalStack } from '../models/ModalStack';

// export interface IModalEngine {
//   /**
//    * Opens a modal and returns its eventual result.
//    */
//   open<TResult = unknown>(
//     request: ModalRequest,
//   ): Promise<ModalResult<TResult>>;

//   /**
//    * Confirms a modal with result data.
//    */
//   confirm<TResult = unknown>(
//     modalId: ModalId,
//     data: TResult,
//   ): Promise<void>;

//   /**
//    * Cancels a modal.
//    */
//   cancel(modalId: ModalId): Promise<void>;

//   /**
//    * Dismisses a modal with a specific reason.
//    */
//   dismiss(
//     modalId: ModalId,
//     reason: ModalDismissReason,
//   ): Promise<void>;

//   /**
//    * Closes all active modals.
//    */
//   closeAll(): Promise<void>;

//   /**
//    * Returns the current modal stack.
//    */
//   getStack(): ModalStack;

//   /**
//    * Checks whether a modal is currently active.
//    */
//   isOpen(modalId: ModalId): boolean;
// }


// // Example usage
// // const result = await modalEngine.open<{
// //   employeeId: string;
// // }>({
// //   id: createModalId('employee-details'),
// //   presentation: {
// //     type: 'center',
// //     width: '80%',
// //   },
// //   content: {
// //     type: 'registered',
// //     componentKey: 'employee-details',
// //   },
// // });

// // switch (result.outcome) {
// //   case 'confirmed':
// //     console.log(result.data.employeeId);
// //     break;

// //   case 'cancelled':
// //     console.log('User cancelled');
// //     break;

// //   case 'dismissed':
// //     console.log('Dismissed:', result.reason);
// //     break;
// // }