
/**
 * State Adapter Contract
 *
 * A StateAdapter connects the framework-independent State Engine
 * to a concrete state-management implementation.
 *
 * Examples:
 * - ReduxStateAdapter
 * - ContextStateAdapter
 * - Future ZustandStateAdapter
 *
 * The State Engine must never directly depend on these libraries.
 */

import { StateDefinition } from './StateDefinition';
import { StateStore } from './StateStore';

export interface StateAdapter {
  /**
   * Unique adapter name.
   *
   * Examples:
   * - redux
   * - context
   * - zustand
   */
  readonly name: string;

  /**
   * Initialize the adapter.
   *
   * This is where provider-specific setup can happen.
   */
  initialize(): Promise<void>;

  /**
   * Dispose the adapter and release resources.
   */
  dispose(): Promise<void>;

  /**
   * Indicates whether the adapter has been initialized.
   */
  isInitialized(): boolean;

  /**
   * Check whether this adapter supports the supplied state definition.
   */
  supports<TState = unknown>(
    definition: StateDefinition<TState>,
  ): boolean;

  /**
   * Create a store for a state definition.
   */
  createStore<TState = unknown>(
    definition: StateDefinition<TState>,
  ): StateStore<TState>;

  /**
   * Dispatch an action to a state store.
   *
   * The adapter translates the generic engine action into
   * the provider-specific action mechanism.
   */
  dispatch<TPayload = unknown>(
    store: StateStore,
    action: string,
    payload?: TPayload,
  ): void;
}

