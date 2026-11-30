
/**
 * Common State Store Contract
 *
 * This interface is intentionally independent of Redux,
 * React Context, Zustand, MobX, etc.
 *
 * Every state adapter must expose its state through this API.
 */

export interface StateStore<TState = unknown> {
  /**
   * Unique name of the state store.
   */
  readonly name: string;

  /**
   * Get the current state.
   */
  getState(): TState;

  /**
   * Replace the complete state.
   *
   * This should normally be used internally by the adapter.
   */
  setState(state: TState): void;

  /**
   * Update the state using the previous state.
   *
   * The updater should return the next state.
   */
  update(
    updater: (previousState: TState) => TState,
  ): void;

  /**
   * Subscribe to state changes.
   *
   * Returns an unsubscribe function.
   */
  subscribe(
    listener: (state: TState) => void,
  ): () => void;

  /**
   * Check whether the store has been initialized.
   */
  isInitialized(): boolean;

  /**
   * Initialize the store.
   */
  initialize(): void;

  /**
   * Dispose the store and remove subscriptions/resources.
   */
  dispose(): void;
}

