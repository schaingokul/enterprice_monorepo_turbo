
/**
 * State Engine Configuration
 *
 * Top-level configuration for the State Engine.
 *
 * This configuration describes which state providers and
 * effect providers are required by the application.
 *
 * Version compatibility and adapter selection are handled
 * by the version/registry layer.
 */

import { StateProviderConfig } from './StateProviderConfig';
import { StateEffectConfig } from './StateEffectConfig';
import { StateCompatibilityConfig } from './StateCompatibilityConfig';

export interface StateConfig {
  /**
   * State provider configurations.
 *
   * Examples:
   * - Redux
   * - React Context
   */
  readonly providers: StateProviderConfig[];

  /**
   * Effect provider configurations.
   *
   * Examples:
   * - Redux Saga
   */
  readonly effects?: StateEffectConfig[];

  /**
   * Compatibility rules used when resolving adapters.
   */
  readonly compatibility?: StateCompatibilityConfig;

  /**
   * Whether the engine should automatically resolve
   * compatible adapters.
   *
   * Default should normally be true.
   */
  readonly autoResolve?: boolean;

  /**
   * Whether unsupported providers/effects should cause
   * initialization to fail.
   *
   * Default should normally be true.
   */
  readonly strict?: boolean;
}

