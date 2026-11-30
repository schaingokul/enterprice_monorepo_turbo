/**
 * Redux State Store
 *
 * Redux-specific implementation of the framework-independent
 * StateStore contract.
 */

import {
  StateStore,
} from '../../contracts/StateStore';

import {
  StateDefinition,
} from '../../contracts/StateDefinition';

export interface ReduxStoreLike<TState> {
  getState(): TState;

  dispatch(
    action: unknown,
  ): unknown;

  subscribe(
    listener: () => void,
  ): () => void;
}

export class ReduxStateStore<TState = unknown>
  implements StateStore<TState>
{
  public readonly name: string;

  private state: TState;

  private initialized = false;

  private reduxStore?: ReduxStoreLike<TState>;

  private readonly definition:
    StateDefinition<TState>;

  constructor(
    name: string,
    initialState: TState,
    definition: StateDefinition<TState>,
    reduxStore?: ReduxStoreLike<TState>,
  ) {
    if (
      !name ||
      typeof name !== 'string'
    ) {
      throw new Error(
        '[ReduxStateStore] Store name must be a non-empty string.',
      );
    }

    this.name = name;
    this.state = initialState;
    this.definition = definition;
    this.reduxStore = reduxStore;
  }

  /**
   * Get the current Redux state.
   */
  getState(): TState {
    this.ensureInitialized();

    if (this.reduxStore) {
      return this.reduxStore.getState();
    }

    return this.state;
  }

  /**
   * Replace the current state.
   *
   * When a Redux store is attached, direct state replacement
   * is intentionally not performed because Redux state must
   * be changed through dispatch.
   */
  setState(
    state: TState,
  ): void {
    this.ensureInitialized();

    if (this.reduxStore) {
      throw new Error(
        '[ReduxStateStore] Direct setState is not supported for an attached Redux store. Use dispatch().',
      );
    }

    this.state = state;

    this.notifySubscribers();
  }

  /**
   * Update the current state.
   *
   * When a Redux store is attached, the update must be
   * represented as a Redux action.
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
        '[ReduxStateStore] State updater must be a function.',
      );
    }

    if (this.reduxStore) {
      throw new Error(
        '[ReduxStateStore] Direct update is not supported for an attached Redux store. Use dispatch().',
      );
    }

    this.state =
      updater(this.state);

    this.notifySubscribers();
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
        '[ReduxStateStore] Listener must be a function.',
      );
    }

    if (this.reduxStore) {
      return this.reduxStore.subscribe(
        () => {
          listener(
            this.reduxStore!.getState(),
          );
        },
      );
    }

    this.localListeners.add(
      listener,
    );

    return () => {
      this.localListeners.delete(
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

    this.localListeners.clear();

    this.reduxStore =
      undefined;

    this.initialized = false;
  }

  /**
   * Attach an actual Redux store.
   *
   * This is intentionally separated from the constructor
   * so the version-specific Redux adapter can create the
   * Redux store first and then attach it here.
   */
  attachReduxStore(
    reduxStore: ReduxStoreLike<TState>,
  ): void {
    this.ensureInitialized();

    if (!reduxStore) {
      throw new Error(
        '[ReduxStateStore] Redux store is required.',
      );
    }

    this.reduxStore =
      reduxStore;
  }

  /**
   * Get the state definition used to create this store.
   */
  getDefinition(): StateDefinition<TState> {
    return this.definition;
  }

  /**
   * Dispatch a Redux action.
   *
   * This method is used internally by ReduxStateAdapter.
   */
  dispatchAction<TPayload = unknown>(
    action: string,
    payload?: TPayload,
  ): void {
    this.ensureInitialized();

    if (!this.reduxStore) {
      throw new Error(
        '[ReduxStateStore] Redux store is not attached.',
      );
    }

    this.reduxStore.dispatch({
      type: action,
      payload,
    });
  }

  private readonly localListeners =
    new Set<
      (state: TState) => void
    >();

  /**
   * Notify local subscribers.
   */
  private notifySubscribers(): void {
    for (
      const listener of this.localListeners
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
        `[ReduxStateStore] Store "${this.name}" is not initialized.`,
      );
    }
  }
}