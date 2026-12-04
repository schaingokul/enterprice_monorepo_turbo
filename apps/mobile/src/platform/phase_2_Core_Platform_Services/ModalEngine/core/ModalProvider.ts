import type { IModalProvider } from '../contracts/IModalProvider';

import type { ModalId } from '../models/ModalId';
import type { ModalRequest } from '../models/ModalRequest';
import type { ModalState } from '../models/ModalState';

import { ModalError } from '../errors/ModalError';

export abstract class ModalProvider implements IModalProvider {
  private readonly presentedModals = new Map<
    ModalId,
    ModalRequest
  >();

  private readonly presentingModals = new Set<ModalId>();

  private readonly dismissingModals = new Set<ModalId>();

  private isDismissingAll = false;

  /**
   * Presents a modal through the host implementation.
   */
  async present(request: ModalRequest): Promise<void> {
    const modalId = request.id;

    if (
      this.isDismissingAll ||
      this.presentedModals.has(modalId) ||
      this.presentingModals.has(modalId)
    ) {
      throw new ModalError(
        `Modal "${modalId}" is already presented or cannot be presented currently.`,
        'MODAL_ALREADY_OPEN',
        {
          modalId,
          operation: 'present',
        },
      );
    }

    this.presentingModals.add(modalId);

    try {
      await this.onPresent(request);

      this.presentedModals.set(modalId, request);
    } catch (error) {
      throw new ModalError(
        `Failed to present modal "${modalId}".`,
        'MODAL_PRESENTATION_FAILED',
        {
          modalId,
          operation: 'present',
          cause: error,
        },
      );
    } finally {
      this.presentingModals.delete(modalId);
    }
  }

  /**
   * Updates an existing modal's presentation state.
   */
  async update(
    modalId: ModalId,
    state: ModalState,
  ): Promise<void> {
    const request = this.presentedModals.get(modalId);

    if (!request || this.dismissingModals.has(modalId)) {
      throw new ModalError(
        `Cannot update modal "${modalId}". Modal is not available for updates.`,
        'MODAL_NOT_OPEN',
        {
          modalId,
          operation: 'update',
        },
      );
    }

    try {
      await this.onUpdate(request, state);
    } catch (error) {
      throw new ModalError(
        `Failed to update modal "${modalId}".`,
        'MODAL_OPERATION_FAILED',
        {
          modalId,
          operation: 'update',
          cause: error,
        },
      );
    }
  }

  /**
   * Dismisses a specific modal.
   *
   * Dismissing a modal that is not presented is a no-op.
   */
  async dismiss(modalId: ModalId): Promise<void> {
    const request = this.presentedModals.get(modalId);

    if (!request) {
      if (this.presentingModals.has(modalId)) {
        throw new ModalError(
          `Cannot dismiss modal "${modalId}" while it is being presented.`,
          'MODAL_OPERATION_FAILED',
          {
            modalId,
            operation: 'dismiss',
          },
        );
      }

      return;
    }

    if (this.dismissingModals.has(modalId)) {
      throw new ModalError(
        `Modal "${modalId}" is already being dismissed.`,
        'MODAL_OPERATION_FAILED',
        {
          modalId,
          operation: 'dismiss',
        },
      );
    }

    this.dismissingModals.add(modalId);

    try {
      await this.onDismiss(request);

      this.presentedModals.delete(modalId);
    } catch (error) {
      throw new ModalError(
        `Failed to dismiss modal "${modalId}".`,
        'MODAL_DISMISSAL_FAILED',
        {
          modalId,
          operation: 'dismiss',
          cause: error,
        },
      );
    } finally {
      this.dismissingModals.delete(modalId);
    }
  }

  /**
   * Dismisses all presented modals in reverse order.
   */
  async dismissAll(): Promise<void> {
    if (this.isDismissingAll) {
      throw new ModalError(
        'A dismiss-all operation is already in progress.',
        'MODAL_OPERATION_FAILED',
        {
          operation: 'dismissAll',
        },
      );
    }

    if (this.presentingModals.size > 0) {
      throw new ModalError(
        'Cannot dismiss all modals while presentation is in progress.',
        'MODAL_OPERATION_FAILED',
        {
          operation: 'dismissAll',
        },
      );
    }

    this.isDismissingAll = true;

    try {
      const modalIds = Array.from(
        this.presentedModals.keys(),
      ).reverse();

      for (const modalId of modalIds) {
        await this.dismiss(modalId);
      }
    } finally {
      this.isDismissingAll = false;
    }
  }

  /**
   * Checks whether a modal has completed presentation.
   */
  isPresented(modalId: ModalId): boolean {
    return this.presentedModals.has(modalId);
  }

  /**
   * Returns the number of successfully presented modals.
   */
  protected getPresentedCount(): number {
    return this.presentedModals.size;
  }

  /**
   * Returns whether any modal is presented.
   */
  protected hasPresentedModals(): boolean {
    return this.presentedModals.size > 0;
  }

  /**
   * Host-specific modal presentation.
   */
  protected abstract onPresent(
    request: ModalRequest,
  ): Promise<void>;

  /**
   * Host-specific modal state update.
   */
  protected abstract onUpdate(
    request: ModalRequest,
    state: ModalState,
  ): Promise<void>;

  /**
   * Host-specific modal dismissal.
   */
  protected abstract onDismiss(
    request: ModalRequest,
  ): Promise<void>;
}

// Method	Responsibility
// present()	Validate and present a modal
// update()	Update an existing modal
// dismiss()	Dismiss a specific modal
// dismissAll()	Dismiss all modals
// isPresented()	Check presentation status
// onPresent()	Host-specific rendering
// onUpdate()	Host-specific state update
// onDismiss()	Host-specific removal