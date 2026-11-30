
import { Platform as RNPlatform } from 'react-native';

import { StorageService } from '../core/StorageService';

import {
  ProviderFactory,
  StorageProviderType,
} from '../providers/ProviderFactory';

import type { Platform as StoragePlatform } from '../foundation';

/**
 * Resolve the React Native platform to the SDK platform.
 *
 * Secure storage supports native iOS and Android only.
 */
const resolveStoragePlatform = (): StoragePlatform => {
  const os = RNPlatform.OS;

  if (os === 'ios' || os === 'android') {
    return 'mobile';
  }

  throw new Error(
    'Secure storage is supported only on iOS and Android.',
  );
};

/**
 * Base storage service.
 */
export abstract class BaseStorage extends StorageService {}

/**
 * Secure storage service.
 *
 * Uses:
 * - iOS Keychain
 * - Android Keystore
 */
export class SecureStorage extends BaseStorage {
  protected readonly provider = ProviderFactory.create({
    name: 'secure-storage',
    type: StorageProviderType.SECURE_STORAGE,
    platform: resolveStoragePlatform(),
    config: {
      namespace: 'default',
    },
  });

  /**
   * Initialize secure storage provider.
   */
  public async initialize(): Promise<void> {
    await this.provider.initialize();
  }
}
