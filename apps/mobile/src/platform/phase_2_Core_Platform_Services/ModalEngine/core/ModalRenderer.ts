import type { IModalProvider } from '../contracts/IModalProvider';

import type { ModalId } from '../models/ModalId';
import type { ModalRequest } from '../models/ModalRequest';
import type { ModalState } from '../models/ModalState';

import { ModalError } from '../errors/ModalError';

type ModalRenderStatus =
  | 'presenting'
  | 'presented'
  | 'dismissing';

export class ModalRenderer {
  private readonly renderStates = new Map<
    ModalId,
    ModalRenderStatus
  >();

  constructor(
    private readonly provider: IModalProvider,
  ) {}

  /**
   * Presents a modal through the configured provider.
   */
  async present(request: ModalRequest): Promise<void> {
    const modalId = request.id;

    if (this.renderStates.has(modalId)) {
      throw new ModalError(
        `Modal "${modalId}" is already being rendered.`,
        'MODAL_ALREADY_OPEN',
        {
          modalId,
          operation: 'present',
        },
      );
    }

    this.renderStates.set(modalId, 'presenting');

    try {
      await this.provider.present(request);

      this.renderStates.set(modalId, 'presented');
    } catch (error) {
      this.renderStates.delete(modalId);

      throw new ModalError(
        `Failed to present modal "${modalId}".`,
        'MODAL_PRESENTATION_FAILED',
        {
          modalId,
          operation: 'present',
          cause: error,
        },
      );
    }
  }

  /**
   * Updates an existing modal's rendering state.
   */
  async update(
    modalId: ModalId,
    state: ModalState,
  ): Promise<void> {
    const status = this.renderStates.get(modalId);

    if (status !== 'presented') {
      throw new ModalError(
        `Cannot update modal "${modalId}". Modal is not presented.`,
        'MODAL_NOT_OPEN',
        {
          modalId,
          operation: 'update',
        },
      );
    }

    await this.provider.update(modalId, state);
  }

  /**
   * Dismisses a specific modal.
   */
  async dismiss(modalId: ModalId): Promise<void> {
    const status = this.renderStates.get(modalId);

    if (status !== 'presented') {
      throw new ModalError(
        `Cannot dismiss modal "${modalId}". Modal is not presented.`,
        'MODAL_NOT_OPEN',
        {
          modalId,
          operation: 'dismiss',
        },
      );
    }

    this.renderStates.set(modalId, 'dismissing');

    try {
      await this.provider.dismiss(modalId);

      this.renderStates.delete(modalId);
    } catch (error) {
      this.renderStates.set(modalId, 'presented');

      throw new ModalError(
        `Failed to dismiss modal "${modalId}".`,
        'MODAL_DISMISSAL_FAILED',
        {
          modalId,
          operation: 'dismiss',
          cause: error,
        },
      );
    }
  }

  /**
   * Dismisses all modals managed by the renderer.
   */
  async dismissAll(): Promise<void> {
    if (this.renderStates.size === 0) {
      return;
    }

    if (
      Array.from(this.renderStates.values()).some(
        status => status !== 'presented',
      )
    ) {
      throw new ModalError(
        'Cannot dismiss all modals while a modal is being presented or dismissed.',
        'MODAL_OPERATION_FAILED',
        {
          operation: 'dismissAll',
        },
      );
    }

    try {
      await this.provider.dismissAll();

      this.renderStates.clear();
    } catch (error) {
      throw new ModalError(
        'Failed to dismiss all rendered modals.',
        'MODAL_DISMISSAL_FAILED',
        {
          operation: 'dismissAll',
          cause: error,
        },
      );
    }
  }

  /**
   * Checks whether a modal is currently presented.
   */
  isPresented(modalId: ModalId): boolean {
    return this.renderStates.get(modalId) === 'presented';
  }

  /**
   * Returns the number of modals managed by the renderer.
   */
  size(): number {
    return this.renderStates.size;
  }
}

// Method	Responsibility
// present()	Coordinate modal presentation
// update()	Update an existing modal
// dismiss()	Dismiss a specific modal
// dismissAll()	Dismiss all rendered modals
// isPresented()	Check presentation status
// size()	Return the number of managed modals
