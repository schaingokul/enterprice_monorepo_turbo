export type ModalLifecycleState =
  | 'idle'
  | 'opening'
  | 'open'
  | 'closing'
  | 'closed';

export interface ModalState {
  readonly lifecycle: ModalLifecycleState;
  readonly isVisible: boolean;
  readonly isAnimating: boolean;
}

export const INITIAL_MODAL_STATE: ModalState = Object.freeze({
  lifecycle: 'idle',
  isVisible: false,
  isAnimating: false,
});