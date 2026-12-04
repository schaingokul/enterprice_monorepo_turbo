
import type { ModalId } from '../models/ModalId';
import type { ModalRequest } from '../models/ModalRequest';
import type { ModalState } from '../models/ModalState';

export interface IModalProvider {
  /**
   * Presents a modal to the host UI.
   */
  present(request: ModalRequest): Promise<void>;

  /**
   * Updates an existing modal's presentation state.
   */
  update(
    modalId: ModalId,
    state: ModalState,
  ): Promise<void>;

  /**
   * Dismisses a specific modal from the host UI.
   */
  dismiss(modalId: ModalId): Promise<void>;

  /**
   * Dismisses all modals managed by this provider.
   */
  dismissAll(): Promise<void>;

  /**
   * Checks whether a modal is currently presented.
   */
  isPresented(modalId: ModalId): boolean;
}


// Method	Responsibility
// present()	Display modal content
// update()	Update modal presentation state
// dismiss()	Remove a specific modal
// dismissAll()	Remove all presented modals
// isPresented()	Check presentation status