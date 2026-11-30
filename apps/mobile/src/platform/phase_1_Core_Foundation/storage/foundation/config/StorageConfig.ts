
import type { Platform } from '../types/Platform';
import type { ProviderConfig } from './ProviderConfig';
import type { PluginConfig } from './PluginConfig';

/**
 * Root configuration for the storage SDK.
 *
 * Responsible for:
 * - Platform selection
 * - Provider registration
 * - Plugin registration
 * - Global SDK behavior
 * - Default provider selection
 * - Default namespace selection
 */
export interface StorageConfig {
  /**
   * Target platform.
   *
   * Examples:
   * mobile
   * web
   */
  readonly platform: Platform;

  /**
   * Enable debug logging.
   */
  readonly debug?: boolean;

  /**
   * Default namespace used when no namespace is supplied.
   */
  readonly defaultNamespace?: string;

  /**
   * Global default provider instance ID.
   * Used only when a context has no explicit provider policy.
   */
  readonly defaultProvider?: string;

  /**
   * All provider instances available to the SDK.
   */
  readonly providers?: readonly ProviderConfig[];

  /**
   * All plugin instances available to the SDK.
   */
  readonly plugins?: readonly PluginConfig[];
}
