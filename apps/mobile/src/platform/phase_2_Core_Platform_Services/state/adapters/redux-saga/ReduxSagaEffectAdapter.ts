/**
 * Redux Saga Effect Adapter
 *
 * Connects the framework-independent State Engine
 * to Redux Saga.
 *
 * Version-specific behavior is delegated to:
 *
 * - ReduxSagaV1Adapter
 * - ReduxSagaV2Adapter
 *
 * The State Engine itself never imports Redux Saga.
 */

import {
  EffectAdapter,
} from '../../contracts/EffectAdapter';

import {
  StateEffect,
  StateEffectContext,
} from '../../contracts/StateEffect';

export interface ReduxSagaEffectRuntime {
  run<TPayload = unknown, TResult = unknown>(
    effect: StateEffect<TPayload, TResult>,
    payload: TPayload,
    context: StateEffectContext,
  ): Promise<TResult>;
}

export class ReduxSagaEffectAdapter
  implements EffectAdapter
{
  public readonly name =
    'redux-saga';

  private initialized = false;

  private versionAdapter?:
    ReduxSagaEffectRuntime;

  /**
   * Initialize Redux Saga adapter.
   */
  async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    this.initialized = true;
  }

  /**
   * Dispose Redux Saga adapter.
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
   * Determine whether this adapter supports
   * the supplied effect.
   */
  supports<TPayload = unknown, TResult = unknown>(
    effect: StateEffect<TPayload, TResult>,
  ): boolean {
    if (!this.initialized) {
      return false;
    }

    return Boolean(
      effect &&
      effect.name &&
      typeof effect.execute === 'function',
    );
  }

  /**
   * Execute a state effect through the selected
   * Redux Saga version adapter.
   */
  async execute<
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
        '[ReduxSagaEffectAdapter] Effect is required.',
      );
    }

    if (
      !effect.name ||
      typeof effect.name !== 'string'
    ) {
      throw new Error(
        '[ReduxSagaEffectAdapter] Effect name must be a non-empty string.',
      );
    }

    if (!this.versionAdapter) {
      throw new Error(
        '[ReduxSagaEffectAdapter] Redux Saga version adapter is not configured.',
      );
    }

    return this.versionAdapter.run(
      effect,
      payload,
      context,
    );
  }

  /**
   * Cancel a running effect.
   *
   * Actual cancellation behavior is delegated to
   * the selected Redux Saga version adapter.
   */
  cancel(
    effectName: string,
  ): void {
    this.ensureInitialized();

    if (
      !effectName ||
      typeof effectName !== 'string'
    ) {
      throw new Error(
        '[ReduxSagaEffectAdapter] Effect name must be a non-empty string.',
      );
    }

    const adapter =
      this.versionAdapter as
        | (ReduxSagaEffectRuntime & {
            cancel?: (
              effectName: string,
            ) => void;
          })
        | undefined;

    if (adapter?.cancel) {
      adapter.cancel(effectName);
    }
  }

  /**
   * Set the version-specific Redux Saga adapter.
   *
   * This will later be called by VersionResolver after
   * determining the installed Redux Saga version.
   */
  setVersionAdapter(
    adapter: ReduxSagaEffectRuntime,
  ): void {
    if (!adapter) {
      throw new Error(
        '[ReduxSagaEffectAdapter] Version adapter is required.',
      );
    }

    this.versionAdapter =
      adapter;
  }

  /**
   * Get the selected version adapter.
   */
  getVersionAdapter():
    ReduxSagaEffectRuntime | undefined {
    return this.versionAdapter;
  }

  /**
   * Ensure the adapter is initialized.
   */
  private ensureInitialized(): void {
    if (!this.initialized) {
      throw new Error(
        '[ReduxSagaEffectAdapter] Adapter is not initialized.',
      );
    }
  }
}