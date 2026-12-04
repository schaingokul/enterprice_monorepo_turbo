
import type { ModalId } from './ModalId';
import type { ModalRequest } from './ModalRequest';
import type { ModalState } from './ModalState';

export interface ModalStackEntry<
  TProps extends object = Record<string, unknown>,
  TPayload = unknown,
> {
  readonly request: ModalRequest<TProps, TPayload>;
  readonly state: ModalState;
  readonly openedAt: number;
}

export interface ModalStack {
  readonly entries: readonly ModalStackEntry[];
  readonly activeModalId: ModalId | null;
  readonly size: number;
  readonly isEmpty: boolean;
}

export const INITIAL_MODAL_STACK: ModalStack = {
  entries: [],
  activeModalId: null,
  size: 0,
  isEmpty: true,
};
