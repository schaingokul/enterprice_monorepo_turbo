
import type { BaseStorageProvider } from './BaseStorageProvider';

import {
  MMKVProvider,
  SQLiteProvider,
  SecureStorageProvider,
  AsyncStorageProvider,
} from './mobile';

// ============================================================
// 1. SUPPORTED PROVIDER TYPES
// ============================================================

export enum StorageProviderType {
  MMKV = 'mmkv',
  ASYNC_STORAGE = 'async-storage',
  SECURE_STORAGE = 'secure-storage',
  SQLITE = 'sqlite',

  // Reserved for future web providers.
  LOCAL_STORAGE = 'local-storage',
  SESSION_STORAGE = 'session-storage',
  INDEXED_DB = 'indexed-db',
}

// ============================================================
// 2. PROVIDER CONSTRUCTOR OPTIONS
// ============================================================

type MMKVOptions =
  ConstructorParameters<typeof MMKVProvider>[0];

type AsyncStorageOptions =
  ConstructorParameters<typeof AsyncStorageProvider>[0];

type SecureStorageOptions =
  ConstructorParameters<typeof SecureStorageProvider>[0];

type SQLiteOptions =
  ConstructorParameters<typeof SQLiteProvider>[0];

// ============================================================
// 3. FACTORY OPTIONS
// ============================================================

export type ProviderFactoryOptions =
  | (MMKVOptions & {
      readonly type: StorageProviderType.MMKV;
    })
  | (AsyncStorageOptions & {
      readonly type: StorageProviderType.ASYNC_STORAGE;
    })
  | (SecureStorageOptions & {
      readonly type: StorageProviderType.SECURE_STORAGE;
    })
  | (SQLiteOptions & {
      readonly type: StorageProviderType.SQLITE;
    });

// ============================================================
// 4. PROVIDER FACTORY
// ============================================================

export class ProviderFactory {

  private constructor() {}
  /**
   * Creates the appropriate storage provider.
   *
   * Provider construction only.
   * Initialization is handled separately by the
   * provider lifecycle / bootstrap process.
   */
  static create(
    options: ProviderFactoryOptions,
  ): BaseStorageProvider {
    switch (options.type) {
      case StorageProviderType.MMKV:
        return new MMKVProvider(options);

      case StorageProviderType.ASYNC_STORAGE:
        return new AsyncStorageProvider(options);

      case StorageProviderType.SECURE_STORAGE:
        return new SecureStorageProvider(options);

      case StorageProviderType.SQLITE:
        return new SQLiteProvider(options);

      default: {
        const exhaustiveCheck: never = options;

        throw new Error(
          `Unsupported storage provider configuration: ${String(exhaustiveCheck)}`,
        );
      }
    }
  }
}
