
/**
 * State Compatibility Configuration
 *
 * Controls how the State Engine handles provider and adapter
 * compatibility checks.
 *
 * This configuration is intentionally independent of Redux,
 * Redux Saga, React Context, or any other implementation.
 */

export interface StateCompatibilityConfig {
  /**
   * Compatibility mode.
   *
   * strict:
   *   Only explicitly compatible versions are accepted.
   *
   * flexible:
   *   Compatible versions may be automatically selected
   *   within the requested version range.
   */
  readonly mode?: StateCompatibilityMode;

  /**
   * Whether the engine should automatically select the
   * best compatible adapter.
   */
  readonly autoResolve?: boolean;

  /**
   * Whether initialization should fail when a compatible
   * adapter cannot be found.
   *
   * true:
   *   Engine initialization fails.
   *
   * false:
   *   Engine can continue without that provider/effect.
   */
  readonly failOnUnsupportedVersion?: boolean;

  /**
   * Whether an exact version match is required.
   *
   * Example:
   *
   * requested: 5.0.0
   * installed: 5.0.1
   *
   * If true, 5.0.1 is not accepted.
   */
  readonly requireExactVersion?: boolean;

  /**
   * Whether an adapter with a newer compatible version
   * can be selected when an exact adapter version is
   * unavailable.
   */
  readonly allowNewerCompatibleVersion?: boolean;

  /**
   * Whether an adapter with an older compatible version
   * can be selected when an exact adapter version is
   * unavailable.
   */
  readonly allowOlderCompatibleVersion?: boolean;
}

/**
 * Compatibility resolution mode.
 */
export type StateCompatibilityMode =
  | 'strict'
  | 'flexible';

