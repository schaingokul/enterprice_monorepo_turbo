
/**
 * State Effect Contract
 *
 * Represents a side-effect operation associated with state.
 *
 * Examples:
 * - API request
 * - Fetch user
 * - Save data
 * - Refresh token
 * - Load products
 *
 * The State Engine does not execute the effect directly.
 * An EffectAdapter is responsible for executing it.
 *
 * Example adapters:
 * - ReduxSagaEffectAdapter
 * - FutureEffectAdapter
 */

export interface StateEffect<TPayload = unknown, TResult = unknown> {
  /**
   * Unique effect name.
   *
   * Example:
   * 'user.fetch'
   * 'user.update'
   * 'products.load'
   */
  readonly name: string;

  /**
   * Optional description of the effect.
   */
  readonly description?: string;

  /**
   * Execute the effect.
   *
   * This function contains the framework-independent business logic.
   *
   * The EffectAdapter decides how and when this function is executed.
   */
  execute(
    payload: TPayload,
    context: StateEffectContext,
  ): Promise<TResult> | TResult;

  /**
   * Optional metadata associated with the effect.
   */
  readonly metadata?: StateEffectMetadata;
}

/**
 * Context supplied to an effect while it is executing.
 *
 * This allows effects to interact with state without directly
 * depending on Redux, Redux Saga, React Context, etc.
 */
export interface StateEffectContext {
  /**
   * Read state from the State Engine.
   */
  getState<TState = unknown>(
    stateName: string,
  ): TState;

  /**
   * Dispatch a state action.
   */
  dispatch<TPayload = unknown>(
    stateName: string,
    action: string,
    payload?: TPayload,
  ): void;
}

/**
 * Optional effect metadata.
 */
export interface StateEffectMetadata {
  /**
   * Feature/module owning this effect.
   */
  readonly feature?: string;

  /**
   * Optional effect version.
   */
  readonly version?: string;

  /**
   * Optional tags.
   */
  readonly tags?: string[];

  /**
   * Whether the effect is safe to execute multiple times.
   */
  readonly idempotent?: boolean;
}

