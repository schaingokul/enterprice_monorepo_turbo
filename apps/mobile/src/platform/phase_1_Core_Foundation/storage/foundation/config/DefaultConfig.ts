import type {
  AnalyticsConfig,
  EncryptionConfig,
  PluginConfig,
  ProviderConfig,
  StorageConfig,
  SyncConfig,
} from '.';

import type { CacheConfig } from '../config/CacheConfig';

/**
 * Default cache configuration.
 */
export const DEFAULT_CACHE_CONFIG: Readonly<CacheConfig> = {
  enabled: true,

  maxEntries: 1000,

  ttl: 5 * 60 * 1000,

  autoCleanup: true,

  cleanupInterval: 60 * 1000,
};

/**
 * Default encryption configuration.
 */
export const DEFAULT_ENCRYPTION_CONFIG: Readonly<EncryptionConfig> = {
  enabled: false,

  algorithm: 'AES-256-GCM',

  autoRotate: false,
};

/**
 * Default synchronization configuration.
 */
export const DEFAULT_SYNC_CONFIG: Readonly<SyncConfig> = {
  enabled: false,

  method: 'POST',

  interval: 5 * 60 * 1000,

  syncOnStartup: true,

  syncOnReconnect: true,

  retryOnFailure: true,

  maxRetries: 3,

  timeout: 30 * 1000,
};

/**
 * Default analytics configuration.
 */
export const DEFAULT_ANALYTICS_CONFIG: Readonly<AnalyticsConfig> = {
  enabled: false,

  trackReads: true,

  trackWrites: true,

  trackDeletes: true,

  trackPerformance: true,

  trackErrors: true,

  autoFlush: true,

  flushInterval: 60 * 1000,

  maxBufferSize: 100,
};

/**
 * Default provider configuration.
 */
export const DEFAULT_PROVIDER_CONFIG: Readonly<Partial<ProviderConfig>> = {
  enabled: true,

  priority: 100,
};

/**
 * Default plugin configuration.
 */
export const DEFAULT_PLUGIN_CONFIG: Readonly<Partial<PluginConfig>> = {
  enabled: true,

  order: 100,
};

/**
 * Default storage engine configuration.
 */
export const DEFAULT_STORAGE_CONFIG: Readonly<Partial<StorageConfig>> = {
  debug: false,

  defaultNamespace: 'default',
};
