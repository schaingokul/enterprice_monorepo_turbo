

import type { ModalId } from './ModalId';
import type { ModalOptions } from './ModalOptions';
import type { ModalPresentation } from './ModalPresentation';

export type ModalComponentKey = string;

export type ModalProps = Record<string, unknown>;

export interface RegisteredModalContent<
  TProps extends object = ModalProps,
> {
  readonly type: 'registered';
  readonly componentKey: ModalComponentKey;
  readonly props?: TProps;
}

export interface CustomModalContent<TPayload = unknown> {
  readonly type: 'custom';
  readonly rendererKey: string;
  readonly payload?: TPayload;
}

export type ModalContentReference =
  | RegisteredModalContent
  | CustomModalContent;

export interface ModalRequest<
  TProps extends object = ModalProps,
  TPayload = unknown,
> {
  readonly id: ModalId;
  readonly presentation: ModalPresentation;
  readonly content:
    | RegisteredModalContent<TProps>
    | CustomModalContent<TPayload>;
  readonly options?: ModalOptions;
  readonly metadata?: Readonly<Record<string, unknown>>;
}


// Usage examples
// Confirmed result
// const result: ModalResult<{ employeeId: string }> = {
//   modalId: createModalId('employee-details'),
//   outcome: 'confirmed',
//   data: {
//     employeeId: 'EMP001',
//   },
// };


// Cancelled result
// const result: ModalResult = {
//   modalId: createModalId('employee-details'),
//   outcome: 'cancelled',
// };


// Dismissed result
// const result: ModalResult = {
//   modalId: createModalId('employee-details'),
//   outcome: 'dismissed',
//   reason: 'backdrop',
// };