
import type {
  ModalRequest,
  ModalState,ModalResult
} from '../models';

export interface IModalHostEvents {
  onDismissRequest?: (modalId: ModalRequest['id']) => void;
}

/**
 * Platform integration contract.
 *
 * The host is responsible for rendering modal content
 * and communicating presentation events.
 */
export interface IModalHost {
  /**
   * Render and present a modal.
   */
  present(request: ModalRequest): Promise<void>;

  /**
   * Update an already presented modal.
   */
  update(
    modalId: ModalRequest['id'],
    state: ModalState,
  ): Promise<void>;

  /**
   * Remove a modal from the platform UI.
   */
  dismiss(
    modalId: ModalRequest['id'],
    result?: ModalResult,
  ): Promise<void>;

  /**
   * Remove all presented modals.
   */
  dismissAll(): Promise<void>;

  /**
   * Check whether a modal is currently presented.
   */
  isPresented(modalId: ModalRequest['id']): boolean;
    setEvents?(events: IModalHostEvents): void;

}
