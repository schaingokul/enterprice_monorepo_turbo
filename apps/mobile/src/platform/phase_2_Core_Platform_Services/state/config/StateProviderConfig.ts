
/**
 * State Provider Configuration
 *
 * Describes a state-management provider that the State Engine
 * should use.
 *
 * Examples:
 * - Redux
 * - React Context
 * - Future providers such as Zustand
 *
 * This configuration does not contain provider-specific
 * implementation logic.
 */

export interface StateProviderConfig {
  /**
   * Provider name.
   *
   * Examples:
   * - 'redux'
   * - 'context'
   */
  readonly name: string;

  /**
   * Whether this provider is enabled.
   */
  readonly enabled?: boolean;

  /**
   * Requested provider version.
   *
   * Examples:
   * - '4.2.1'
   * - '5.0.0'
   * - '^5.0.0'
   * - '>=4.0.0 <6.0.0'
   *
   * The VersionResolver will interpret this value.
   */
  readonly version?: string;

  /**
   * Optional priority when multiple providers
   * are available.
   *
   * Higher priority can be preferred during resolution.
   */
  readonly priority?: number;

  /**
   * Whether the engine is allowed to automatically
   * select a compatible adapter for this provider.
   *
   * Defaults to true.
   */
  readonly autoResolve?: boolean;

  /**
   * Provider-specific configuration.
   *
   * Kept as unknown so the core State Engine does not
   * depend on Redux, Context, or another provider.
   */
  readonly options?: Record<string, unknown>;
}

