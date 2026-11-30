/**
 * Context State Store
 *
 * Framework-independent store implementation intended
 * for React Context based state management.
 *
 * This class does not directly import React.
 */

import {
  StateStore,
} from '../../contracts/StateStore';

import {
  StateDefinition,
} from '../../contracts/StateDefinition';

export class ContextStateStore<TState = unknown>
  implements StateStore<TState>
{
  public readonly name: string;

  private state: TState;

  private initialized = false;

  private readonly definition:
    StateDefinition<TState>;

  private readonly listeners =
    new Set<
      (state: TState) => void
    >();

  constructor(
    name: string,
    initialState: TState,
    definition: StateDefinition<TState>,
  ) {
    if (
      !name ||
      typeof name !== 'string'
    ) {
      throw new Error(
        '[ContextStateStore] Store name must be a non-empty string.',
      );
    }

    if (!definition) {
      throw new Error(
        '[ContextStateStore] State definition is required.',
      );
    }

    this.name = name;
    this.state = initialState;
    this.definition = definition;
  }

  /**
   * Get the current state.
   */
  getState(): TState {
    this.ensureInitialized();

    return this.state;
  }

  /**
   * Replace the complete state.
   */
  setState(
    state: TState,
  ): void {
    this.ensureInitialized();

    this.state = state;

    this.notifyListeners();
  }

  /**
   * Update state using an updater function.
   */
  update(
    updater: (
      previousState: TState,
    ) => TState,
  ): void {
    this.ensureInitialized();

    if (
      typeof updater !== 'function'
    ) {
      throw new Error(
        '[ContextStateStore] State updater must be a function.',
      );
    }

    this.state =
      updater(this.state);

    this.notifyListeners();
  }

  /**
   * Subscribe to state changes.
   */
  subscribe(
    listener: (
      state: TState,
    ) => void,
  ): () => void {
    this.ensureInitialized();

    if (
      typeof listener !== 'function'
    ) {
      throw new Error(
        '[ContextStateStore] Listener must be a function.',
      );
    }

    this.listeners.add(
      listener,
    );

    return () => {
      this.listeners.delete(
        listener,
      );
    };
  }

  /**
   * Check initialization status.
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
   * Get the original state definition.
   */
  getDefinition(): StateDefinition<TState> {
    return this.definition;
  }

  /**
   * Dispatch an action defined in StateDefinition.
   *
   * The actual state transition is handled by the
   * action function registered in the definition.
   */
  dispatchAction<TPayload = unknown>(
    action: string,
    payload?: TPayload,
  ): void {
    this.ensureInitialized();

    if (
      !action ||
      typeof action !== 'string'
    ) {
      throw new Error(
        '[ContextStateStore] Action must be a non-empty string.',
      );
    }

    const actionHandler =
      this.definition.actions?.[
        action
      ];

    if (!actionHandler) {
      throw new Error(
        `[ContextStateStore] Action "${action}" is not registered for state "${this.name}".`,
      );
    }

    this.state =
      actionHandler(
        this.state,
        payload,
      );

    this.notifyListeners();
  }

  /**
   * Notify all subscribers about a state change.
   */
  private notifyListeners(): void {
    for (
      const listener of this.listeners
    ) {
      listener(this.state);
    }
  }

  /**
   * Ensure the store is initialized.
   */
  private ensureInitialized(): void {
    if (!this.initialized) {
      throw new Error(
        `[ContextStateStore] Store "${this.name}" is not initialized.`,
      );
    }
  }
}