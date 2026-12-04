import type { IModalStackManager } from '../contracts/IModalStackManager';
import type { IModalEventEmitter } from '../contracts/IModalEventEmitter';

import type { ModalId } from '../models/ModalId';
import type { ModalRequest } from '../models/ModalRequest';
import type { ModalResult } from '../models/ModalResult';
import type { ModalState } from '../models/ModalState';

import { ModalError } from '../errors/ModalError';

export class ModalLifecycle {
  constructor(
    private readonly stackManager: IModalStackManager,
    private readonly eventEmitter: IModalEventEmitter,
  ) {}

  /**
   * Transitions a modal from idle to opening.
   */
  beginOpening(request: ModalRequest): void {
    const modalId = request.id;
    const currentState = this.getRequiredState(modalId);

    this.ensureTransition(
      modalId,
      currentState,
      ['idle'],
      'opening',
    );

    const nextState: ModalState = {
      lifecycle: 'opening',
      isVisible: true,
      isAnimating: true,
    };

    this.updateState(modalId, nextState);

    this.eventEmitter.emit({
      type: 'modal:opening',
      modalId,
      request,
      timestamp: Date.now(),
    });
  }

  /**
   * Transitions a modal from opening to open.
   */
  markOpened(modalId: ModalId): void {
    const currentState = this.getRequiredState(modalId);

    this.ensureTransition(
      modalId,
      currentState,
      ['opening'],
      'open',
    );

    const nextState: ModalState = {
      lifecycle: 'open',
      isVisible: true,
      isAnimating: false,
    };

    this.updateState(modalId, nextState);

    this.eventEmitter.emit({
      type: 'modal:opened',
      modalId,
      timestamp: Date.now(),
    });
  }

  /**
   * Transitions a modal from opening or open to closing.
   */
  beginClosing(modalId: ModalId): void {
    const currentState = this.getRequiredState(modalId);

    this.ensureTransition(
      modalId,
      currentState,
      ['opening', 'open'],
      'closing',
    );

    const nextState: ModalState = {
      lifecycle: 'closing',
      isVisible: true,
      isAnimating: true,
    };

    this.updateState(modalId, nextState);

    this.eventEmitter.emit({
      type: 'modal:closing',
      modalId,
      timestamp: Date.now(),
    });
  }

  /**
   * Transitions a modal from closing to closed.
   *
   * The caller is responsible for removing the modal
   * entry from the stack after this operation.
   */
  markClosed(
    modalId: ModalId,
    result: ModalResult,
  ): void {
    if (result.modalId !== modalId) {
      throw new ModalError(
        'The result modal ID does not match the lifecycle modal ID.',
        'MODAL_OPERATION_FAILED',
        {
          modalId,
          operation: 'markClosed',
        },
      );
    }

    const currentState = this.getRequiredState(modalId);

    this.ensureTransition(
      modalId,
      currentState,
      ['closing'],
      'closed',
    );

    const nextState: ModalState = {
      lifecycle: 'closed',
      isVisible: false,
      isAnimating: false,
    };

    this.updateState(modalId, nextState);

    const timestamp = Date.now();

    this.emitOutcomeEvent(modalId, result, timestamp);

    this.eventEmitter.emit({
      type: 'modal:closed',
      modalId,
      result,
      timestamp,
    });
  }

  /**
   * Returns the current lifecycle state.
   */
  getState(modalId: ModalId): ModalState | undefined {
    return this.stackManager.get(modalId)?.state;
  }

  /**
   * Checks whether the modal exists in the stack.
   */
  exists(modalId: ModalId): boolean {
    return this.stackManager.has(modalId);
  }

  /**
   * Retrieves the required lifecycle state.
   */
  private getRequiredState(modalId: ModalId): ModalState {
    const entry = this.stackManager.get(modalId);

    if (!entry) {
      throw new ModalError(
        `Modal "${modalId}" does not exist in the stack.`,
        'MODAL_NOT_OPEN',
        {
          modalId,
          operation: 'lifecycle',
        },
      );
    }

    return entry.state;
  }

  /**
   * Validates whether a lifecycle transition is allowed.
   */
  private ensureTransition(
    modalId: ModalId,
    currentState: ModalState,
    allowedStates: readonly ModalState['lifecycle'][],
    nextState: ModalState['lifecycle'],
  ): void {
    if (!allowedStates.includes(currentState.lifecycle)) {
      throw new ModalError(
        `Invalid modal transition: ${currentState.lifecycle} -> ${nextState}.`,
        'MODAL_OPERATION_FAILED',
        {
          modalId,
          operation: 'lifecycle-transition',
          metadata: {
            currentState: currentState.lifecycle,
            nextState,
            allowedStates,
          },
        },
      );
    }
  }

  /**
   * Updates the modal state in the stack.
   */
  private updateState(
    modalId: ModalId,
    state: ModalState,
  ): void {
    this.stackManager.update(modalId, state);
  }

  /**
   * Publishes the appropriate completion event.
   */
  private emitOutcomeEvent(
    modalId: ModalId,
    result: ModalResult,
    timestamp: number,
  ): void {
    switch (result.outcome) {
      case 'confirmed':
        this.eventEmitter.emit({
          type: 'modal:confirmed',
          modalId,
          result,
          timestamp,
        });
        break;

      case 'cancelled':
        this.eventEmitter.emit({
          type: 'modal:cancelled',
          modalId,
          result,
          timestamp,
        });
        break;

      case 'dismissed':
        this.eventEmitter.emit({
          type: 'modal:dismissed',
          modalId,
          result,
          timestamp,
        });
        break;
    }
  }
}

// Method	Responsibility
// beginOpening()	Publish opening event
// markOpened()	Update state to open
// beginClosing()	Update state to closing
// markClosed()	Update state to closed and publish completion events
// getState()	Retrieve current lifecycle state