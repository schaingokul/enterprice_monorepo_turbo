/**
 * Default State Store
 *
 * Framework-independent state store implementation.
 *
 * This class does not depend on:
 * - Redux
 * - Redux Saga
 * - React Context
 * - Zustand
 * - Any other state-management library
 *
 * Concrete adapters can extend or wrap this store when
 * integrating with a specific state-management framework.
 */

import { StateStore } from '../contracts/StateStore';

export class DefaultStateStore<TState = unknown>
  implements StateStore<TState>
{
  public readonly name: string;

  private state: TState;

  private initialized = false;

  private readonly listeners =
    new Set<(state: TState) => void>();

  constructor(
    name: string,
    initialState: TState,
  ) {
    if (
      !name ||
      typeof name !== 'string'
    ) {
      throw new Error(
        '[DefaultStateStore] Store name must be a non-empty string.',
      );
    }

    this.name = name;
    this.state = initialState;
  }

  /**
   * Get the current state.
   */
  getState(): TState {
    this.ensureInitialized();

    return this.state;
  }

  /**
   * Replace the current state.
   */
  setState(
    state: TState,
  ): void {
    this.ensureInitialized();

    this.state = state;

    this.notifyListeners();
  }

  /**
   * Update the current state using an updater function.
   */
  update(
    updater: (
      previousState: TState,
    ) => TState,
  ): void {
    this.ensureInitialized();

    if (typeof updater !== 'function') {
      throw new Error(
        '[DefaultStateStore] State updater must be a function.',
      );
    }

    const nextState =
      updater(this.state);

    this.state = nextState;

    this.notifyListeners();
  }

  /**
   * Subscribe to state changes.
   *
   * Returns an unsubscribe function.
   */
  subscribe(
    listener: (
      state: TState,
    ) => void,
  ): () => void {
    this.ensureInitialized();

    if (typeof listener !== 'function') {
      throw new Error(
        '[DefaultStateStore] Listener must be a function.',
      );
    }

    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  }

  /**
   * Check whether the store is initialized.
   */
  isInitialized(): boolean {
    return this.initialized;
  }

  /**
   * Initialize the store.
   */
  initialize(): void {
    if (this.initialized) {
      return;
    }

    this.initialized = true;
  }

  /**
   * Dispose the store.
   */
  dispose(): void {
    if (!this.initialized) {
      return;
    }

    this.listeners.clear();

    this.initialized = false;
  }

  /**
   * Notify all subscribers.
   */
  private notifyListeners(): void {
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  /**
   * Ensure the store is initialized.
   */
  private ensureInitialized(): void {
    if (!this.initialized) {
      throw new Error(
        `[DefaultStateStore] Store "${this.name}" is not initialized.`,
      );
    }
  }
}