
/**
 * Effect Adapter Contract
 *
 * Connects the framework-independent StateEffect API
 * to a concrete side-effect implementation.
 *
 * Examples:
 * - ReduxSagaEffectAdapter
 * - Future effect adapters
 *
 * The State Engine must not directly depend on Redux Saga.
 */

import {
  StateEffect,
  StateEffectContext,
} from './StateEffect';

export interface EffectAdapter {
  /**
   * Unique adapter name.
   *
   * Example:
   * 'redux-saga'
   */
  readonly name: string;

  /**
   * Initialize the effect adapter.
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
   * Check whether this adapter supports the supplied effect.
   */
  supports<TPayload = unknown, TResult = unknown>(
    effect: StateEffect<TPayload, TResult>,
  ): boolean;

  /**
   * Execute an effect.
   *
   * The adapter decides how the effect is scheduled/executed.
   */
  execute<TPayload = unknown, TResult = unknown>(
    effect: StateEffect<TPayload, TResult>,
    payload: TPayload,
    context: StateEffectContext,
  ): Promise<TResult>;

  /**
   * Cancel a running effect.
   *
   * Not every effect system may support cancellation.
   */
  cancel?(effectName: string): void;
}

