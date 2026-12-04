
import type {
  IModalHost,
  IModalHostEvents,
} from './IModalHost';

import type {
  ModalId,
  ModalRequest,
  ModalState,
  ModalResult,
} from '../models';

import { ModalError } from '../errors/ModalError';

export interface ModalHostEntry {
  readonly request: ModalRequest;
  readonly state: ModalState;
}

export class ReactNativeModalHost implements IModalHost {
  private readonly entries = new Map<
    ModalId,
    ModalHostEntry
  >();

  private snapshot: readonly ModalHostEntry[] =
    Object.freeze([]);

  private readonly listeners = new Set<() => void>();

  private events: IModalHostEvents = {};

  /**
   * Registers host event callbacks.
   */
  setEvents(events: IModalHostEvents): void {
    this.events = events;
  }

  /**
   * Subscribes to host changes.
   */
  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  };

  /**
   * Returns the current immutable snapshot.
   */
  getSnapshot = (): readonly ModalHostEntry[] => {
    return this.snapshot;
  };

  /**
   * Presents a modal.
   */
  async present(request: ModalRequest): Promise<void> {
    const modalId = request.id;

    if (this.entries.has(modalId)) {
      throw new ModalError(
        `Modal "${modalId}" is already presented.`,
        'MODAL_ALREADY_OPEN',
        {
          modalId,
          operation: 'host.present',
        },
      );
    }

    this.entries.set(modalId, {
      request,
      state: {
        lifecycle: 'opening',
        isVisible: true,
        isAnimating: true,
      },
    });

    this.publish();
  }

  /**
   * Updates a presented modal.
   */
  async update(
    modalId: ModalId,
    state: ModalState,
  ): Promise<void> {
    const entry = this.entries.get(modalId);

    if (!entry) {
      throw new ModalError(
        `Cannot update modal "${modalId}". It is not presented.`,
        'MODAL_NOT_OPEN',
        {
          modalId,
          operation: 'host.update',
        },
      );
    }

    this.entries.set(modalId, {
      ...entry,
      state,
    });

    this.publish();
  }

  /**
   * Dismisses a specific modal.
   */
  async dismiss(
    modalId: ModalId,
    _result?: ModalResult,
  ): Promise<void> {
    if (!this.entries.has(modalId)) {
      return;
    }

    this.entries.delete(modalId);

    this.publish();
  }

  /**
   * Dismisses all presented modals in reverse order.
   */
  async dismissAll(): Promise<void> {
    const modalIds = Array.from(
      this.entries.keys(),
    ).reverse();

    for (const modalId of modalIds) {
      this.entries.delete(modalId);
    }

    this.publish();
  }

  /**
   * Handles a platform back-button dismissal request.
   * Does not directly remove the modal.
   */
  requestDismiss(modalId: ModalId): void {
    if (!this.entries.has(modalId)) {
      return;
    }

    this.events.onDismissRequest?.(modalId);
  }

  /**
   * Checks whether a modal is presented.
   */
  isPresented(modalId: ModalId): boolean {
    return this.entries.has(modalId);
  }

  /**
   * Publishes an updated snapshot.
   */
  private publish(): void {
    this.snapshot = Object.freeze(
      Array.from(this.entries.values()),
    );

    this.listeners.forEach(listener => listener());
  }
}
