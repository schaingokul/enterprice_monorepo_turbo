
import type { ProviderType } from '../types';

/**
 * Built-in storage provider names.
 */
export const PROVIDER_NAMES = {
  /**
   * Mobile providers
   */
  ASYNC_STORAGE: 'async-storage',
  MMKV: 'mmkv',
  SECURE_STORAGE: 'secure-storage',
  SQLITE: 'sqlite',

  /**
   * Web providers
   */
  LOCAL_STORAGE: 'local-storage',
  SESSION_STORAGE: 'session-storage',
  INDEXED_DB: 'indexed-db',
} as const satisfies Record<string, ProviderType>;

/**
 * Built-in provider name type.
 */
export type BuiltInProviderName =
  (typeof PROVIDER_NAMES)[keyof typeof PROVIDER_NAMES];

/**
 * Default provider for mobile platforms.
 *
 * MMKV is preferred for general-purpose
 * high-performance mobile storage.
 */
export const DEFAULT_MOBILE_PROVIDER: ProviderType =
  PROVIDER_NAMES.MMKV;

/**
 * Default provider for web platforms.
 *
 * IndexedDB is preferred for asynchronous,
 * structured and larger datasets.
 */
export const DEFAULT_WEB_PROVIDER: ProviderType =
  PROVIDER_NAMES.INDEXED_DB;
