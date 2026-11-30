
import type { MMKV } from 'react-native-mmkv';

import {
  isStorageNamespace,
  type ProviderOptions,
  type StorageKey,
  type StorageMetadata,
  type StorageNamespace,
  type StorageValue,
} from '../../../foundation';

import { BaseStorageProvider } from '../../BaseStorageProvider';

import { NamespaceBuilder } from '../../../foundation/utils/NamespaceBuilder';

import { isValidLogicalKey } from '../../../foundation/types/StorageKey';

import {
  createMMKVStorage,
  type MMKVConfig,
} from './MMKVConfig';

// ============================================================
// 1. MMKV PROVIDER CONFIGURATION
// ============================================================

export interface MMKVProviderConfig
  extends Record<string, unknown> {
  readonly mmkv?: Partial<MMKVConfig>;
}

// ============================================================
// 2. MMKV STORAGE PROVIDER
// ============================================================

export class MMKVProvider extends BaseStorageProvider {
  private storage!: MMKV;

  constructor(
    options: ProviderOptions<MMKVProviderConfig>,
  ) {
    super(options);
  }

  // ==========================================================
  // 3. INITIALIZATION
  // ==========================================================

  protected async onInitialize(
    options: ProviderOptions,
  ): Promise<void> {
    if (!options.name?.trim()) {
      throw new Error(
        'MMKVProvider: Provider name is required.',
      );
    }

    const config =
      options.config as MMKVProviderConfig | undefined;

    this.storage = createMMKVStorage({
      ...config?.mmkv,
      id: options.name,
    });
  }

  // ==========================================================
  // 4. SET VALUE
  // ==========================================================

  protected async onSet<T extends StorageValue>(
    key: StorageKey,
    value: T,
  ): Promise<void> {
    const physicalKey = this.toValueKey(key);
    const metadataKey = this.toMetadataKey(key);

    const serialized = JSON.stringify(value);

    if (serialized === undefined) {
      throw new Error(
        `MMKVProvider: Unable to serialize value for key "${key}".`,
      );
    }

    const storedMetadata = this.readMetadata(metadataKey);

    const existingMetadata = this.isExpired(storedMetadata)
      ? null
      : storedMetadata;

    const now = Date.now();

    const metadata: StorageMetadata = {
      provider: this.providerOptions.type,
      namespace: this.extractNamespace(key),
      createdAt: existingMetadata?.createdAt ?? now,
      updatedAt: now,
      version: existingMetadata?.version ?? '1',

      ...(existingMetadata?.expiresAt !== undefined
        ? { expiresAt: existingMetadata.expiresAt }
        : {}),
    };

    // Store the value first, followed by its metadata.
    this.storage.set(physicalKey, serialized);
    this.storage.set(metadataKey, JSON.stringify(metadata));
  }

  // ==========================================================
  // 5. GET VALUE
  // ==========================================================

  protected async onGet<T extends StorageValue>(
    key: StorageKey,
  ): Promise<T | null> {
    const physicalKey = this.toValueKey(key);
    const metadataKey = this.toMetadataKey(key);

    const serialized = this.storage.getString(physicalKey);

    if (serialized === undefined) {
      return null;
    }

    const metadata = this.readMetadata(metadataKey);

    if (this.isExpired(metadata)) {
      this.removePhysicalEntry(physicalKey, metadataKey);
      return null;
    }

    try {
      return JSON.parse(serialized) as T;
    } catch {
      throw new Error(
        `MMKVProvider: Unable to deserialize value for key "${key}".`,
      );
    }
  }

  // ==========================================================
  // 6. CHECK EXISTENCE
  // ==========================================================

  protected async onHas(
    key: StorageKey,
  ): Promise<boolean> {
    const physicalKey = this.toValueKey(key);
    const metadataKey = this.toMetadataKey(key);

    const serialized = this.storage.getString(physicalKey);

    if (serialized === undefined) {
      return false;
    }

    const metadata = this.readMetadata(metadataKey);

    if (this.isExpired(metadata)) {
      this.removePhysicalEntry(physicalKey, metadataKey);
      return false;
    }

    return true;
  }

  // ==========================================================
  // 7. DELETE VALUE
  // ==========================================================

  protected async onDelete(
    key: StorageKey,
  ): Promise<void> {
    this.removePhysicalEntry(
      this.toValueKey(key),
      this.toMetadataKey(key),
    );
  }

  // ==========================================================
  // 8. CLEAR NAMESPACE
  // ==========================================================

  protected async onClear(
    namespace: StorageNamespace,
  ): Promise<void> {
    if (!isStorageNamespace(namespace)) {
      throw new Error(
        'MMKVProvider: Invalid storage namespace.',
      );
    }

    const namespacePrefix =
      `__storage_sdk__:${encodeURIComponent(namespace)}::`;

    const physicalKeys = this.storage.getAllKeys();

    for (const physicalKey of physicalKeys) {
      if (physicalKey.startsWith(namespacePrefix)) {
        this.storage.remove(physicalKey);
      }
    }
  }

  // ==========================================================
  // 9. GET KEYS
  // ==========================================================

  protected async onKeys(
    namespace?: StorageNamespace,
  ): Promise<StorageKey[]> {
    if (
      namespace !== undefined &&
      !isStorageNamespace(namespace)
    ) {
      throw new Error(
        'MMKVProvider: Invalid storage namespace.',
      );
    }

    const physicalKeys = this.storage.getAllKeys();

    const result: StorageKey[] = [];

    const valueMarker = '::value::';
    const storagePrefix = '__storage_sdk__:';

    for (const physicalKey of physicalKeys) {
      if (!physicalKey.startsWith(storagePrefix)) {
        continue;
      }

      const markerIndex = physicalKey.indexOf(valueMarker);

      if (markerIndex === -1) {
        continue;
      }

      const encodedKey = physicalKey.slice(
        markerIndex + valueMarker.length,
      );

      let decodedKey: string;

      try {
        decodedKey = decodeURIComponent(encodedKey);
      } catch {
        continue;
      }

      const storageKey = decodedKey as StorageKey;

      try {
        const extractedNamespace =
          this.extractNamespace(storageKey);

        // Verify the physical key is canonical.
        if (this.toValueKey(storageKey) !== physicalKey) {
          continue;
        }

        if (
          namespace !== undefined &&
          extractedNamespace !== namespace
        ) {
          continue;
        }

        if (await this.onHas(storageKey)) {
          result.push(storageKey);
        }
      } catch {
        // Ignore malformed persisted keys.
        continue;
      }
    }

    return result;
  }

  // ==========================================================
  // 10. GET METADATA
  // ==========================================================

  protected async onGetMetadata(
    key: StorageKey,
  ): Promise<StorageMetadata | null> {
    const physicalKey = this.toValueKey(key);
    const metadataKey = this.toMetadataKey(key);

    if (this.storage.getString(physicalKey) === undefined) {
      return null;
    }

    const metadata = this.readMetadata(metadataKey);

    if (this.isExpired(metadata)) {
      this.removePhysicalEntry(physicalKey, metadataKey);
      return null;
    }

    return metadata;
  }

  // ==========================================================
  // 11. DESTROY
  // ==========================================================

  protected async onDestroy(): Promise<void> {
    // MMKV does not require a per-instance close operation
    // through the current createMMKVStorage abstraction.
  }

  // ==========================================================
  // 12. NAMESPACE EXTRACTION
  // ==========================================================

  private extractNamespace(
    key: StorageKey,
  ): StorageNamespace {
    const separatorIndex = key.indexOf('.');

    if (
      separatorIndex <= 0 ||
      separatorIndex === key.length - 1
    ) {
      throw new Error(
        `MMKVProvider: Invalid storage key "${key}".`,
      );
    }

    const namespaceValue = key.slice(0, separatorIndex);
    const logicalKey = key.slice(separatorIndex + 1);

    if (!NamespaceBuilder.validate(namespaceValue)) {
      throw new Error(
        `MMKVProvider: Invalid namespace in key "${key}".`,
      );
    }

    if (!isValidLogicalKey(logicalKey)) {
      throw new Error(
        `MMKVProvider: Invalid logical key in "${key}".`,
      );
    }

    return namespaceValue as StorageNamespace;
  }

  // ==========================================================
  // 13. PHYSICAL VALUE KEY
  // ==========================================================

  private toValueKey(key: StorageKey): string {
    const namespace = this.extractNamespace(key);

    return (
      `__storage_sdk__:${encodeURIComponent(namespace)}` +
      `::value::${encodeURIComponent(key)}`
    );
  }

  // ==========================================================
  // 14. PHYSICAL METADATA KEY
  // ==========================================================

  private toMetadataKey(key: StorageKey): string {
    const namespace = this.extractNamespace(key);

    return (
      `__storage_sdk__:${encodeURIComponent(namespace)}` +
      `::metadata::${encodeURIComponent(key)}`
    );
  }

  // ==========================================================
  // 15. READ METADATA
  // ==========================================================

  private readMetadata(
    metadataKey: string,
  ): StorageMetadata | null {
    const serialized = this.storage.getString(metadataKey);

    if (serialized === undefined) {
      return null;
    }

    try {
      return JSON.parse(serialized) as StorageMetadata;
    } catch {
      return null;
    }
  }

  // ==========================================================
  // 16. EXPIRY CHECK
  // ==========================================================

  private isExpired(
    metadata: StorageMetadata | null,
  ): boolean {
    return (
      metadata?.expiresAt !== undefined &&
      metadata.expiresAt <= Date.now()
    );
  }

  // ==========================================================
  // 17. REMOVE PHYSICAL ENTRY
  // ==========================================================

  private removePhysicalEntry(
    physicalKey: string,
    metadataKey: string,
  ): void {
    this.storage.remove(physicalKey);
    this.storage.remove(metadataKey);
  }
}
