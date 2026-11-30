/**
 * React Context State Adapter
 *
 * Connects the framework-independent State Engine
 * to React Context based state management.
 *
 * The adapter itself does not depend on React components.
 * React-specific provider and hook behavior will live under:
 *
 * - state/react/StateProvider.tsx
 * - state/react/useStateEngine.ts
 * - state/react/useStateStore.ts
 *
 * Version-specific behavior is delegated to:
 *
 * - ReactContextAdapter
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
  ContextStateStore,
} from './ContextStateStore';

export interface ContextStateRuntime {
  createStore<TState = unknown>(
    definition: StateDefinition<TState>,
  ): StateStore<TState>;

  dispatch<TPayload = unknown>(
    store: StateStore,
    action: string,
    payload?: TPayload,
  ): void;
}

export class ContextStateAdapter
  implements StateAdapter
{
  public readonly name =
    'context';

  private initialized = false;

  private versionAdapter?:
    ContextStateRuntime;

  /**
   * Initialize Context adapter.
   */
  async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    this.initialized = true;
  }

  /**
   * Dispose Context adapter.
   */
  async dispose(): Promise<void> {
    if (!this.initialized) {
      return;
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
   * Check whether this adapter supports
   * the supplied state definition.
   */
  supports<TState = unknown>(
    definition: StateDefinition<TState>,
  ): boolean {
    if (!this.initialized) {
      return false;
    }

    return Boolean(
      definition &&
      definition.name &&
      typeof definition.name === 'string',
    );
  }

  /**
   * Create a Context-based state store.
   *
   * The version-specific adapter will be used when
   * configured. Otherwise, the framework-independent
   * ContextStateStore is used.
   */
  createStore<TState = unknown>(
    definition: StateDefinition<TState>,
  ): StateStore<TState> {
    this.ensureInitialized();

    if (!definition) {
      throw new Error(
        '[ContextStateAdapter] State definition is required.',
      );
    }

    if (
      !definition.name ||
      typeof definition.name !== 'string'
    ) {
      throw new Error(
        '[ContextStateAdapter] State name must be a non-empty string.',
      );
    }

    if (this.versionAdapter) {
      return this.versionAdapter.createStore(
        definition,
      );
    }

    const store =
      new ContextStateStore<TState>(
        definition.name,
        definition.initialState,
        definition,
      );

    store.initialize();

    return store;
  }

  /**
   * Dispatch an action through the Context adapter.
   */
  dispatch<TPayload = unknown>(
    store: StateStore,
    action: string,
    payload?: TPayload,
  ): void {
    this.ensureInitialized();

    if (!store) {
      throw new Error(
        '[ContextStateAdapter] State store is required.',
      );
    }

    if (
      !action ||
      typeof action !== 'string'
    ) {
      throw new Error(
        '[ContextStateAdapter] Action must be a non-empty string.',
      );
    }

    if (this.versionAdapter) {
      this.versionAdapter.dispatch(
        store,
        action,
        payload,
      );

      return;
    }

    const contextStore =
      this.getContextStore(store);

    contextStore.dispatchAction(
      action,
      payload,
    );
  }

  /**
   * Configure the version-specific Context adapter.
   */
  setVersionAdapter(
    adapter: ContextStateRuntime,
  ): void {
    if (!adapter) {
      throw new Error(
        '[ContextStateAdapter] Version adapter is required.',
      );
    }

    this.versionAdapter =
      adapter;
  }

  /**
   * Get the configured version adapter.
   */
  getVersionAdapter():
    ContextStateRuntime | undefined {
    return this.versionAdapter;
  }

  /**
   * Convert a generic StateStore into
   * a ContextStateStore.
   */
  private getContextStore<TState>(
    store: StateStore<TState>,
  ): ContextStateStore<TState> {
    if (
      !(store instanceof ContextStateStore)
    ) {
      throw new Error(
        '[ContextStateAdapter] Provided store is not a ContextStateStore.',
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
        '[ContextStateAdapter] Adapter is not initialized.',
      );
    }
  }
}