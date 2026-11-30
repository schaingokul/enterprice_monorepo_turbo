/**
 * Built-in storage plugin values.
 */
export const PluginType = {
  CACHE: 'cache',
  TTL: 'ttl',
  SYNC: 'sync',
  MIGRATION: 'migration',
  ANALYTICS: 'analytics',
  ENCRYPTION: 'encryption',
} as const;

/**
 * Built-in storage plugin type.
 */
export type BuiltInPluginType =
  (typeof PluginType)[keyof typeof PluginType];

/**
 * Supports built-in and custom plugin names.
 */
export type PluginType =
  | BuiltInPluginType
  | (string & {});