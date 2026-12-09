/**
 * State Engine
 *
 * Provides a framework-independent API for:
 * - Registering state definitions
 * - Creating state stores
 * - Reading state
 * - Updating state
 * - Dispatching actions
 * - Running effects
 * - Managing state adapters
 *
 * The engine itself must not depend on Redux, Redux Saga,
 * React Context, or any other state-management library.
 */

import type {
  Engine,
} from '../../../engineRegister/Engine';

import { StateDefinition } from './StateDefinition';
import { StateStore } from './StateStore';
import { StateEffect } from './StateEffect';

export interface StateEngine extends Engine {
  /**
   * Initialize the state engine.
   *
   * Must be called before using the engine.
   */
  initialize(): Promise<void>;

  /**
   * Dispose the state engine and release resources.
   */
  dispose(): Promise<void>;

  /**
   * Indicates whether the engine has been initialized.
   */
  isInitialized(): boolean;

  /**
   * Register a state definition.
   */
  registerState<TState = unknown>(
    definition: StateDefinition<TState>,
  ): void;

  /**
   * Register multiple state definitions.
   */
  registerStates(
    definitions: StateDefinition<any>[],
  ): void;

  /**
   * Create or retrieve a state store for a registered state.
   */
  getStore<TState = unknown>(
    stateName: string,
  ): StateStore<TState>;

  /**
   * Check whether a state has been registered.
   */
  hasState(stateName: string): boolean;

  /**
   * Dispatch an action to a state store.
   */
  dispatch<TPayload = unknown>(
    stateName: string,
    action: string,
    payload?: TPayload,
  ): void;

  /**
   * Read the current state.
   */
  getState<TState = unknown>(
    stateName: string,
  ): TState;

  /**
   * Run a registered state effect.
   */
  runEffect<TPayload = unknown>(
    effect: StateEffect<TPayload>,
    payload?: TPayload,
  ): Promise<unknown>;
}