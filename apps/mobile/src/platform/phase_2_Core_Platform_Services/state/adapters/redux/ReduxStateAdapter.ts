/**
 * Redux State Adapter
 *
 * Framework-independent bridge between the State Engine
 * and Redux.
 *
 * Version-specific behavior is delegated to:
 *
 * - ReduxV4Adapter
 * - ReduxV5Adapter
 */

import {
  StateAdapter,
} from '../../contracts/StateAdapter';

import {
  StateDefinition,
} from '../../contracts/StateDefinition';

import {
  StateStore,
} from '../../contracts/StateStore';

import {
  ReduxStateStore,
} from './ReduxStateStore';

import {
  ReduxVersionAdapter,
} from './versions/ReduxVersionAdapter';

export class ReduxStateAdapter
  implements StateAdapter
{
  public readonly name =
    'redux';

  private initialized = false;

  /**
   * Selected Redux version adapter.
   *
   * Example:
   *
   * Redux 4.x -> ReduxV4Adapter
   * Redux 5.x -> ReduxV5Adapter
   */
  private versionAdapter?:
    ReduxVersionAdapter;

  /**
   * Initialize Redux adapter.
   */
  async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    if (this.versionAdapter) {
      await this.versionAdapter.initialize();
    }

    this.initialized = true;
  }

  /**
   * Dispose Redux adapter.
   */
  async dispose(): Promise<void> {
    if (!this.initialized) {
      return;
    }

    if (this.versionAdapter) {
      await this.versionAdapter.dispose();
    }

    this.versionAdapter =
      undefined;

    this.initialized = false;
  }

  /**
   * Check initialization status.
   */
  isInitialized(): boolean {
    return this.initialized;
  }

  /**
   * Determine whether Redux can handle
   * the supplied state definition.
   */
  supports<TState = unknown>(
    definition: StateDefinition<TState>,
  ): boolean {
    if (!this.initialized) {
      return false;
    }

    if (
      !definition ||
      !definition.name
    ) {
      return false;
    }

    /**
     * If a version adapter has been selected,
     * allow it to perform version-specific
     * compatibility checks.
     */
    if (this.versionAdapter) {
      return this.versionAdapter.supports(
        definition,
      );
    }

    return true;
  }

  /**
   * Create a Redux-backed state store.
   */
  createStore<TState = unknown>(
    definition: StateDefinition<TState>,
  ): StateStore<TState> {
    this.ensureInitialized();

    if (
      !definition ||
      !definition.name
    ) {
      throw new Error(
        '[ReduxStateAdapter] Invalid state definition.',
      );
    }

    /**
     * If a version adapter has been selected,
     * let it create the store.
     */
    if (this.versionAdapter) {
      return this.versionAdapter.createStore(
        definition,
      );
    }

    /**
     * Fallback implementation.
     *
     * This allows ReduxStateAdapter to work even
     * before version-specific adapters are connected.
     */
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
   * Dispatch an action to a Redux state store.
   */
  dispatch<TPayload = unknown>(
    store: StateStore,
    action: string,
    payload?: TPayload,
  ): void {
    this.ensureInitialized();

    if (!store) {
      throw new Error(
        '[ReduxStateAdapter] State store is required.',
      );
    }

    if (
      !action ||
      typeof action !== 'string'
    ) {
      throw new Error(
        '[ReduxStateAdapter] Action must be a non-empty string.',
      );
    }

    /**
     * Version-specific dispatch.
     */
    if (this.versionAdapter) {
      this.versionAdapter.dispatch(
        store,
        action,
        payload,
      );

      return;
    }

    /**
     * Fallback dispatch.
     */
    const reduxStore =
      this.getReduxStore(
        store,
      );

    reduxStore.dispatchAction(
      action,
      payload,
    );
  }

  /**
   * Attach the selected Redux version adapter.
   */
  setVersionAdapter(
    adapter: ReduxVersionAdapter,
  ): void {
    if (!adapter) {
      throw new Error(
        '[ReduxStateAdapter] Version adapter is required.',
      );
    }

    this.versionAdapter =
      adapter;
  }

  /**
   * Get the currently selected version adapter.
   */
  getVersionAdapter():
    ReduxVersionAdapter |
    undefined {
    return this.versionAdapter;
  }

  /**
   * Ensure the adapter is initialized.
   */
  private ensureInitialized(): void {
    if (!this.initialized) {
      throw new Error(
        '[ReduxStateAdapter] Adapter is not initialized.',
      );
    }
  }

  /**
   * Ensure the supplied store is a ReduxStateStore.
   *
   * Used only by the fallback implementation.
   */
  private getReduxStore<TState>(
    store: StateStore<TState>,
  ): ReduxStateStore<TState> {
    if (
      !(store instanceof ReduxStateStore)
    ) {
      throw new Error(
        '[ReduxStateAdapter] Provided store is not a ReduxStateStore.',
      );
    }

    return store;
  }
}