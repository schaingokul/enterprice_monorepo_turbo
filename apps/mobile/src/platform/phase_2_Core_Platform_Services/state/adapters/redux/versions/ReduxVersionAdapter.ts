/**
 * Redux Version Adapter Contract
 *
 * Defines the common contract for all Redux version-specific
 * adapters.
 *
 * Examples:
 * - ReduxV4Adapter
 * - ReduxV5Adapter
 *
 * The State Engine can work with this contract without knowing
 * which Redux version is installed.
 */

import {
  StateDefinition,
} from '../../../contracts/StateDefinition';

import {
  StateStore,
} from '../../../contracts/StateStore';

import {
  ReduxStoreLike,
} from '../ReduxStateStore';

export interface ReduxVersionAdapter {
  /**
   * Adapter identifier.
   *
   * Example:
   * - redux-v4
   * - redux-v5
   */
  readonly name: string;

  /**
   * Redux provider version range supported by this adapter.
   *
   * Example:
   * >=5.0.0 <6.0.0
   */
  readonly supportedVersion: string;

  /**
   * Initialize the version-specific adapter.
   */
  initialize(): Promise<void>;

  /**
   * Dispose the version-specific adapter.
   */
  dispose(): Promise<void>;

  /**
   * Check initialization state.
   */
  isInitialized(): boolean;

  /**
   * Check whether the adapter supports a state definition.
   */
  supports<TState = unknown>(
    definition: StateDefinition<TState>,
  ): boolean;

  /**
   * Create a StateStore for the Redux version.
   */
  createStore<TState = unknown>(
    definition: StateDefinition<TState>,
  ): StateStore<TState>;

  /**
   * Dispatch an action.
   */
  dispatch<TPayload = unknown>(
    store: StateStore,
    action: string,
    payload?: TPayload,
  ): void;

  /**
   * Attach the actual Redux store implementation.
   */
  attachReduxStore<TState>(
    store: StateStore<TState>,
    reduxStore: ReduxStoreLike<TState>,
  ): void;
}