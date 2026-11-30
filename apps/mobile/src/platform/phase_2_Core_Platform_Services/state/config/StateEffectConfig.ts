
/**
 * State Effect Provider Configuration
 *
 * Describes an effect-management provider used by the
 * State Engine.
 *
 * Examples:
 * - redux-saga
 * - Future effect providers
 *
 * The configuration is provider-independent.
 */

export interface StateEffectConfig {
  /**
   * Effect provider name.
   *
   * Examples:
   * - 'redux-saga'
   */
  readonly name: string;

  /**
   * Whether this effect provider is enabled.
   */
  readonly enabled?: boolean;

  /**
   * Requested provider version or version range.
   *
   * Examples:
   * - '1.3.0'
   * - '^1.3.0'
   * - '>=1.0.0 <3.0.0'
   */
  readonly version?: string;

  /**
   * Optional priority when multiple compatible
   * effect adapters are available.
   */
  readonly priority?: number;

  /**
   * Whether the engine should automatically resolve
   * a compatible effect adapter.
   *
   * Defaults to true.
   */
  readonly autoResolve?: boolean;

  /**
   * Provider-specific configuration.
   *
   * The core engine treats this as an opaque object.
   * Redux-Saga-specific options will be interpreted only
   * by the Redux Saga adapter.
   */
  readonly options?: Record<string, unknown>;
}

