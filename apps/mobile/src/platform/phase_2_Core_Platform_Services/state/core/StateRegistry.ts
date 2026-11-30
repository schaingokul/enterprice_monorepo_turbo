/**
 * State Registry
 *
 * Responsible for registering and managing state definitions
 * and their associated state stores.
 *
 * The registry is framework-independent.
 *
 * It does not know about:
 * - Redux
 * - Redux Saga
 * - React Context
 * - Zustand
 * - Any other state library
 */

import { StateDefinition } from '../contracts/StateDefinition';
import { StateStore } from '../contracts/StateStore';

export class StateRegistry {
  private readonly definitions =
    new Map<string, StateDefinition<any>>();

  private readonly stores =
    new Map<string, StateStore<any>>();

  /**
   * Register a state definition.
   */
  register<TState = unknown>(
    definition: StateDefinition<TState>,
  ): void {
    this.validateDefinition(definition);

    if (this.definitions.has(definition.name)) {
      throw new Error(
        `[StateRegistry] State "${definition.name}" is already registered.`,
      );
    }

    this.definitions.set(
      definition.name,
      definition,
    );
  }

  /**
   * Check whether a state definition exists.
   */
  has(
    stateName: string,
  ): boolean {
    return this.definitions.has(stateName);
  }

  /**
   * Get a state definition.
   */
  getDefinition<TState = unknown>(
    stateName: string,
  ): StateDefinition<TState> | undefined {
    return this.definitions.get(
      stateName,
    ) as StateDefinition<TState> | undefined;
  }

  /**
   * Get a required state definition.
   */
  getRequiredDefinition<TState = unknown>(
    stateName: string,
  ): StateDefinition<TState> {
    const definition =
      this.getDefinition<TState>(
        stateName,
      );

    if (!definition) {
      throw new Error(
        `[StateRegistry] State "${stateName}" is not registered.`,
      );
    }

    return definition;
  }

  /**
   * Register a state store.
   *
   * The state definition must already be registered.
   */
  setStore<TState = unknown>(
    stateName: string,
    store: StateStore<TState>,
  ): void {
    this.getRequiredDefinition<TState>(
      stateName,
    );

    if (this.stores.has(stateName)) {
      throw new Error(
        `[StateRegistry] Store for state "${stateName}" is already registered.`,
      );
    }

    this.stores.set(
      stateName,
      store,
    );
  }

  /**
   * Check whether a store exists.
   */
  hasStore(
    stateName: string,
  ): boolean {
    return this.stores.has(stateName);
  }

  /**
   * Get a state store.
   */
  getStore<TState = unknown>(
    stateName: string,
  ): StateStore<TState> | undefined {
    return this.stores.get(
      stateName,
    ) as StateStore<TState> | undefined;
  }

  /**
   * Get a required state store.
   */
  getRequiredStore<TState = unknown>(
    stateName: string,
  ): StateStore<TState> {
    const store =
      this.getStore<TState>(
        stateName,
      );

    if (!store) {
      throw new Error(
        `[StateRegistry] Store for state "${stateName}" is not registered.`,
      );
    }

    return store;
  }

  /**
   * Get all registered state definitions.
   */
  getDefinitions(): StateDefinition<any>[] {
    return Array.from(
      this.definitions.values(),
    );
  }

  /**
   * Get all registered stores.
   */
  getStores(): StateStore<any>[] {
    return Array.from(
      this.stores.values(),
    );
  }

  /**
   * Get number of registered states.
   */
  get size(): number {
    return this.definitions.size;
  }

  /**
   * Get number of registered stores.
   */
  get storeSize(): number {
    return this.stores.size;
  }

  /**
   * Remove a state definition and its store.
   *
   * Store disposal is intentionally handled by
   * the State Engine lifecycle.
   */
  remove(
    stateName: string,
  ): boolean {
    const definitionRemoved =
      this.definitions.delete(
        stateName,
      );

    this.stores.delete(
      stateName,
    );

    return definitionRemoved;
  }

  /**
   * Clear the registry.
   *
   * Store disposal is intentionally not performed here.
   */
  clear(): void {
    this.definitions.clear();
    this.stores.clear();
  }

  /**
   * Validate a state definition.
   */
  private validateDefinition(
    definition: StateDefinition<any>,
  ): void {
    if (!definition) {
      throw new Error(
        '[StateRegistry] State definition is required.',
      );
    }

    if (
      !definition.name ||
      typeof definition.name !== 'string'
    ) {
      throw new Error(
        '[StateRegistry] State name must be a non-empty string.',
      );
    }

    if (
      definition.initialState === undefined
    ) {
      throw new Error(
        `[StateRegistry] Initial state is required for "${definition.name}".`,
      );
    }
  }
}