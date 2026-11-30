
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * AsyncStorage configuration.
 *
 * Contains provider-level configuration only.
 *
 * Tenant namespace is intentionally excluded.
 */
export interface AsyncStorageConfig {
  /**
   * Unique storage provider identifier.
   */
  readonly id: string;

  /**
   * Application-level prefix for storage keys.
   */
  readonly prefix: string;

  /**
   * AsyncStorage implementation.
   *
   * Allows custom storage implementation for testing.
   */
  readonly storage?: typeof AsyncStorage;
}

/**
 * Default AsyncStorage configuration.
 */
export const defaultAsyncStorageConfig: AsyncStorageConfig = {
  id: 'default-storage',
  prefix: 'storage',
  storage: AsyncStorage,
};

/**
 * Create AsyncStorage configuration.
 *
 * Custom configuration overrides default values.
 */
export function createAsyncStorageConfig(
  config?: Partial<AsyncStorageConfig>,
): AsyncStorageConfig {
  const resolvedConfig: AsyncStorageConfig = {
    ...defaultAsyncStorageConfig,
    ...config,
  };

  if (
    typeof resolvedConfig.id !== 'string' ||
    resolvedConfig.id.trim().length === 0
  ) {
    throw new Error(
      'AsyncStorageConfig: Storage ID is required.',
    );
  }

  if (
    typeof resolvedConfig.prefix !== 'string' ||
    resolvedConfig.prefix.trim().length === 0
  ) {
    throw new Error(
      'AsyncStorageConfig: Storage prefix is required.',
    );
  }

  return resolvedConfig;
}
