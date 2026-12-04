
import type { ModalId } from './ModalId';

export type ModalDismissReason =
  | 'backdrop'
  | 'back-button'
  | 'close-action'
  | 'gesture'
  | 'programmatic';

export interface ModalConfirmedResult<TData = unknown> {
  readonly modalId: ModalId;
  readonly outcome: 'confirmed';
  readonly data: TData;
}

export interface ModalCancelledResult {
  readonly modalId: ModalId;
  readonly outcome: 'cancelled';
}

export interface ModalDismissedResult {
  readonly modalId: ModalId;
  readonly outcome: 'dismissed';
  readonly reason: ModalDismissReason;
}

export type ModalResult<TData = unknown> =
  | ModalConfirmedResult<TData>
  | ModalCancelledResult
  | ModalDismissedResult;
