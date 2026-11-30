/**
 * Built-in mobile storage providers.
 */
export type MobileProviderType =
  | 'async-storage'
  | 'mmkv'
  | 'secure-storage'
  | 'sqlite';

/**
 * Built-in web storage providers.
 */
export type WebProviderType =
  | 'local-storage'
  | 'session-storage'
  | 'indexed-db';

/**
 * All built-in storage providers.
 */
export type BuiltInProviderType =
  | MobileProviderType
  | WebProviderType;
/**
 * Supported built-in and custom storage providers.
 */
export type ProviderType =
  | BuiltInProviderType
  | (string & {});