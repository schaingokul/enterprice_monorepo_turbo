
import type { SetOptions } from 'react-native-keychain';

/**
 * Secure Storage configuration.
 */
export interface SecureStorageConfig {
  /**
   * Base Keychain service name.
   */
  readonly service: string;

  /**
   * Service identifier prefix.
   */
  readonly prefix: string;

  /**
   * Keychain options.
   */
  readonly options?: SetOptions;
}

/**
 * Default configuration.
 */
export const defaultSecureStorageConfig: SecureStorageConfig = {
  service: 'com.storage.sdk.secure',
  prefix: 'secure',
};

/**
 * Create configuration.
 */
export function createSecureStorageConfig(
  config?: Partial<SecureStorageConfig>,
): SecureStorageConfig {
  return {
    ...defaultSecureStorageConfig,
    ...config,
  };
}
