/**
 * React Context Version Adapter
 *
 * Version-specific adapter for React Context.
 *
 * The adapter itself does not create React components.
 * React Provider/Consumer integration will be handled
 * by the React layer under:
 *
 * - state/react/StateProvider.tsx
 * - state/react/useStateStore.ts
 */

import {
  StateDefinition,
} from '../../../contracts/StateDefinition';

import {
  StateStore,
} from '../../../contracts/StateStore';

import {
  ContextStateStore,
} from '../ContextStateStore';

import {
  ContextStateRuntime,
} from '../ContextStateAdapter';

export class ReactContextAdapter
  implements ContextStateRuntime
{
  public readonly name =
    'react-context';

  public readonly supportedVersion =
    '>=18.0.0 <20.0.0';

  private initialized = false;

  /**
   * Initialize React Context adapter.
   */
  async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    this.initialized = true;
  }

  /**
   * Dispose React Context adapter.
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
   * Check whether the state definition is supported.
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
   * Create a Context state store.
   */
  createStore<TState = unknown>(
    definition: StateDefinition<TState>,
  ): StateStore<TState> {
    this.ensureInitialized();

    if (!definition) {
      throw new Error(
        '[ReactContextAdapter] State definition is required.',
      );
    }

    if (
      !definition.name ||
      typeof definition.name !== 'string'
    ) {
      throw new Error(
        '[ReactContextAdapter] State name must be a non-empty string.',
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
   * Dispatch an action through Context state.
   */
  dispatch<TPayload = unknown>(
    store: StateStore,
    action: string,
    payload?: TPayload,
  ): void {
    this.ensureInitialized();

    if (!store) {
      throw new Error(
        '[ReactContextAdapter] State store is required.',
      );
    }

    if (
      !action ||
      typeof action !== 'string'
    ) {
      throw new Error(
        '[ReactContextAdapter] Action must be a non-empty string.',
      );
    }

    const contextStore =
      this.getContextStore(store);

    contextStore.dispatchAction(
      action,
      payload,
    );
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
        '[ReactContextAdapter] Provided store is not a ContextStateStore.',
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
        '[ReactContextAdapter] Adapter is not initialized.',
      );
    }
  }
}