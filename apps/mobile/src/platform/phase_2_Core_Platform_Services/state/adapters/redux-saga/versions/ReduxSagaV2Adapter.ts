/**
 * Redux Saga v2 Adapter
 *
 * Version-specific adapter for Redux Saga 2.x.
 *
 * This class contains Redux Saga v2-specific integration
 * while keeping the State Engine completely framework-independent.
 */

import {
  StateEffect,
  StateEffectContext,
} from '../../../contracts/StateEffect';

import {
  ReduxSagaEffectRuntime,
} from '../ReduxSagaEffectAdapter';

export class ReduxSagaV2Adapter
  implements ReduxSagaEffectRuntime
{
  public readonly name =
    'redux-saga-v2';

  public readonly supportedVersion =
    '>=2.0.0 <3.0.0';

  private initialized = false;

  /**
   * Initialize Redux Saga v2 adapter.
   */
  async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    this.initialized = true;
  }

  /**
   * Dispose Redux Saga v2 adapter.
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
   * Check whether this adapter supports the effect.
   */
  supports<TPayload = unknown, TResult = unknown>(
    effect: StateEffect<TPayload, TResult>,
  ): boolean {
    return (
      this.initialized &&
      !!effect &&
      typeof effect.name === 'string' &&
      effect.name.length > 0 &&
      typeof effect.execute === 'function'
    );
  }

  /**
   * Run an effect through Redux Saga v2.
   *
   * The concrete Redux Saga runtime bridge will be
   * connected separately.
   */
  async run<
    TPayload = unknown,
    TResult = unknown,
  >(
    effect: StateEffect<TPayload, TResult>,
    payload: TPayload,
    context: StateEffectContext,
  ): Promise<TResult> {
    this.ensureInitialized();

    if (!effect) {
      throw new Error(
        '[ReduxSagaV2Adapter] Effect is required.',
      );
    }

    if (
      !effect.name ||
      typeof effect.name !== 'string'
    ) {
      throw new Error(
        '[ReduxSagaV2Adapter] Effect name must be a non-empty string.',
      );
    }

    if (
      typeof effect.execute !== 'function'
    ) {
      throw new Error(
        `[ReduxSagaV2Adapter] Effect "${effect.name}" must implement execute().`,
      );
    }

    if (!context) {
      throw new Error(
        '[ReduxSagaV2Adapter] Effect context is required.',
      );
    }

    /*
     * Temporary framework-independent execution.
     *
     * The actual Redux Saga v2 runtime integration
     * will be connected through the runtime bridge.
     */
    return effect.execute(
      payload,
      context,
    );
  }

  /**
   * Ensure the adapter is initialized.
   */
  private ensureInitialized(): void {
    if (!this.initialized) {
      throw new Error(
        '[ReduxSagaV2Adapter] Adapter is not initialized.',
      );
    }
  }
}