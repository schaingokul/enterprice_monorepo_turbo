import type { IModalStackManager } from '../contracts/IModalStackManager';

import type { ModalId } from '../models/ModalId';
import type {
  ModalStack,
  ModalStackEntry,
} from '../models/ModalStack';
import type { ModalState } from '../models/ModalState';

import { ModalError } from '../errors/ModalError';

export class ModalManager implements IModalStackManager {
  /**
   * Stores modal entries in insertion order.
   */
  private readonly entries = new Map<
    ModalId,
    ModalStackEntry
  >();

  /**
   * Adds a modal entry to the stack.
   */
  push(entry: ModalStackEntry): void {
    const modalId = entry.request.id;

    if (this.entries.has(modalId)) {
      throw new ModalError(
        `Modal "${modalId}" already exists in the stack.`,
        'MODAL_ALREADY_OPEN',
        {
          modalId,
          operation: 'push',
        },
      );
    }

    this.entries.set(
      modalId,
      this.createEntrySnapshot(entry),
    );
  }

  /**
   * Removes a modal from the stack by its ID.
   */
  remove(modalId: ModalId): ModalStackEntry | undefined {
    const entry = this.entries.get(modalId);

    if (!entry) {
      return undefined;
    }

    this.entries.delete(modalId);

    return this.createEntrySnapshot(entry);
  }

  /**
   * Retrieves a modal entry by its ID.
   */
  get(modalId: ModalId): ModalStackEntry | undefined {
    const entry = this.entries.get(modalId);

    return entry
      ? this.createEntrySnapshot(entry)
      : undefined;
  }

  /**
   * Retrieves the currently active modal entry.
   * The most recently pushed modal is considered active.
   */
  getActive(): ModalStackEntry | undefined {
    const entries = Array.from(this.entries.values());

    const activeEntry =
      entries.length > 0
        ? entries[entries.length - 1]
        : undefined;

    return activeEntry
      ? this.createEntrySnapshot(activeEntry)
      : undefined;
  }

  /**
   * Returns an immutable snapshot of the modal stack.
   */
  getStack(): ModalStack {
    const entries = Array.from(this.entries.values()).map(
      (entry) => this.createEntrySnapshot(entry),
    );

    const activeEntry =
      entries.length > 0
        ? entries[entries.length - 1]
        : undefined;

    return Object.freeze({
      entries: Object.freeze(entries),
      activeModalId: activeEntry?.request.id ?? null,
      size: entries.length,
      isEmpty: entries.length === 0,
    });
  }

  /**
   * Checks whether a modal exists in the stack.
   */
  has(modalId: ModalId): boolean {
    return this.entries.has(modalId);
  }

  /**
   * Returns the number of entries in the stack.
   */
  size(): number {
    return this.entries.size;
  }

  /**
   * Updates the state of an existing modal entry.
   */
  update(
    modalId: ModalId,
    state: ModalState,
  ): void {
    const entry = this.entries.get(modalId);

    if (!entry) {
      throw new ModalError(
        `Cannot update modal "${modalId}". Modal does not exist.`,
        'MODAL_NOT_OPEN',
        {
          modalId,
          operation: 'update',
        },
      );
    }

    this.entries.set(
      modalId,
      this.createEntrySnapshot({
        ...entry,
        state,
      }),
    );
  }

  /**
   * Removes all entries from the stack.
   */
  clear(): void {
    this.entries.clear();
  }

  /**
   * Creates an immutable snapshot of a modal entry.
   */
  private createEntrySnapshot(
    entry: ModalStackEntry,
  ): ModalStackEntry {
    return Object.freeze({
      request: entry.request,
      state: Object.freeze({ ...entry.state }),
      openedAt: entry.openedAt,
    });
  }
}