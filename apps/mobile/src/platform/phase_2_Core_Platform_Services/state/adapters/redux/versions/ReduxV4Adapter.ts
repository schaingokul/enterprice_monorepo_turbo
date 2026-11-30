/**
 * Redux v4 Adapter
 *
 * Version-specific adapter for Redux 4.x.
 *
 * This class contains Redux v4-specific integration only.
 * Generic State Engine behavior remains in the core layer.
 */

import {
  StateAdapter,
} from '../../../contracts/StateAdapter';

import {
  StateDefinition,
} from '../../../contracts/StateDefinition';

import {
  StateStore,
} from '../../../contracts/StateStore';

import {
  ReduxStateStore,
  ReduxStoreLike,
} from '../ReduxStateStore';

export class ReduxV4Adapter
  implements StateAdapter
{
  public readonly name =
    'redux-v4';

  private initialized = false;

  /**
   * Initialize the Redux v4 adapter.
   */
  async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    this.initialized = true;
  }

  /**
   * Dispose the Redux v4 adapter.
   */
  async dispose(): Promise<void> {
    if (!this.initialized) {
      return;
    }

    this.initialized = false;
  }

  /**
   * Check initialization status.
   */
  isInitialized(): boolean {
    return this.initialized;
  }

  /**
   * Determine whether this adapter supports
   * the supplied state definition.
   */
  supports<TState = unknown>(
    definition: StateDefinition<TState>,
  ): boolean {
    return (
      this.initialized &&
      !!definition &&
      typeof definition.name === 'string' &&
      definition.name.length > 0
    );
  }

  /**
   * Create a Redux v4-compatible state store.
   *
   * The actual Redux store can be attached later through
   * attachReduxStore().
   */
  createStore<TState = unknown>(
    definition: StateDefinition<TState>,
  ): StateStore<TState> {
    this.ensureInitialized();

    if (!definition) {
      throw new Error(
        '[ReduxV4Adapter] State definition is required.',
      );
    }

    if (
      !definition.name ||
      typeof definition.name !== 'string'
    ) {
      throw new Error(
        '[ReduxV4Adapter] State name must be a non-empty string.',
      );
    }

    const store =
      new ReduxStateStore<TState>(
        definition.name,
        definition.initialState,
        definition,
      );

    store.initialize();

    return store;
  }

  /**
   * Dispatch an action through the Redux v4 store.
   */
  dispatch<TPayload = unknown>(
    store: StateStore,
    action: string,
    payload?: TPayload,
  ): void {
    this.ensureInitialized();

    if (!store) {
      throw new Error(
        '[ReduxV4Adapter] State store is required.',
      );
    }

    if (
      !action ||
      typeof action !== 'string'
    ) {
      throw new Error(
        '[ReduxV4Adapter] Action must be a non-empty string.',
      );
    }

    const reduxStore =
      this.getReduxStore(store);

    reduxStore.dispatchAction(
      action,
      payload,
    );
  }

  /**
   * Attach an actual Redux v4 store.
   *
   * The Redux store is kept behind ReduxStoreLike so
   * the core State Engine does not depend directly on
   * Redux types.
   */
  attachReduxStore<TState>(
    store: StateStore<TState>,
    reduxStore: ReduxStoreLike<TState>,
  ): void {
    this.ensureInitialized();

    const reduxStateStore =
      this.getReduxStore(store);

    reduxStateStore.attachReduxStore(
      reduxStore,
    );
  }

  /**
   * Get the Redux-specific store implementation.
   */
  private getReduxStore<TState>(
    store: StateStore<TState>,
  ): ReduxStateStore<TState> {
    if (
      !(store instanceof ReduxStateStore)
    ) {
      throw new Error(
        '[ReduxV4Adapter] Provided store is not a ReduxStateStore.',
      );
    }

    return store;
  }

  /**
   * Ensure the adapter is initialized.
   */
  private ensureInitialized(): void {
    if (!this.initialized) {
      throw new Error(
        '[ReduxV4Adapter] Adapter is not initialized.',
      );
    }
  }
}