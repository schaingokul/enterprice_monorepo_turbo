
import type { PluginType } from '../types';

/**
 * Built-in storage plugin names.
 */
export const PLUGIN_NAMES = {
  /**
   * Memory caching and read optimization.
   */
  CACHE: 'cache',

  /**
   * Expiration and TTL management.
   */
  TTL: 'ttl',

  /**
   * Offline synchronization.
   */
  SYNC: 'sync',

  /**
   * Storage version migration.
   */
  MIGRATION: 'migration',

  /**
   * Storage analytics and performance metrics.
   */
  ANALYTICS: 'analytics',

  /**
   * Storage data encryption.
   */
  ENCRYPTION: 'encryption',
} as const satisfies Record<string, PluginType>;

/**
 * Built-in plugin name type.
 */
export type BuiltInPluginName =
  (typeof PLUGIN_NAMES)[keyof typeof PLUGIN_NAMES];
