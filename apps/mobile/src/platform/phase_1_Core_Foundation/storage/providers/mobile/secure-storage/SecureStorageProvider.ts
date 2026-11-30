
import * as Keychain from 'react-native-keychain';

import {
  isStorageNamespace,
  type ProviderOptions,
  type StorageKey,
  type StorageMetadata,
  type StorageNamespace,
  type StorageValue,
} from '../../../foundation';

import { BaseStorageProvider } from '../../BaseStorageProvider';

import { StorageKeyBuilder } from '../../../core/StorageKeyBuilder';

import { createSecureStorageConfig, defaultSecureStorageConfig, type SecureStorageConfig, } from './SecureStorageConfig';

/**
 * Secure Storage provider-specific configuration.
 */
export interface SecureStorageProviderConfig
  extends Record<string, unknown> {
  // readonly namespace?: string;
  readonly secureStorage?: Partial<SecureStorageConfig>;
}

/**
 * Secure Storage Provider.
 *
 * Uses:
 * - Android Keystore
 * - iOS Keychain
 *
 * Supports multiple namespaces through fully qualified storage keys.
 * Namespace isolation is maintained through namespace-specific indexes.
 */

export class SecureStorageProvider extends BaseStorageProvider {
  private config!: SecureStorageConfig;

  private valueServicePrefix!: string;

  private metadataServicePrefix!: string;

  private namespaceIndexPrefix!: string;

  private globalNamespaceIndexService!: string;

  private mutationPromise: Promise<void> = Promise.resolve();

  constructor(
    options: ProviderOptions<SecureStorageProviderConfig>,
  ) {
    super(options);
  }

  /**
   * Initialize secure storage configuration.
   */
  protected async onInitialize(
    options: ProviderOptions,
  ): Promise<void> {
    const providerConfig =
      options.config as SecureStorageProviderConfig | undefined;

      const secureConfig = providerConfig?.secureStorage;

      const baseService = secureConfig?.service ?? defaultSecureStorageConfig.service;

      const providerService = `${baseService}.${encodeURIComponent(options.name)}`;

    this.config = createSecureStorageConfig({
      ...secureConfig,
      service: providerService,
    });

    const base = `${this.config.service}.${encodeURIComponent(this.config.prefix)}`;

    this.valueServicePrefix = `${base}.value.`;
    this.metadataServicePrefix = `${base}.metadata.`;
    this.namespaceIndexPrefix = `${base}.namespace-index.`;
    this.globalNamespaceIndexService = `${base}.namespaces`;
  }

  /**
   * Store a value and its metadata securely.
   */
  protected async onSet<T extends StorageValue>(
  key: StorageKey,
  value: T,
): Promise<void> {
  await this.runMutation(async () => {
    const namespace = this.getNamespaceFromKey(key);

    const serialized = JSON.stringify(value);

    if (serialized === undefined) {
      throw new Error(
        `Unable to serialize value for key "${key}".`,
      );
    }

    const valueService = this.toValueService(key);
    const metadataService = this.toMetadataService(key);

    const existingMetadata =
      await this.readMetadata(metadataService);

    const now = Date.now();

    const preserveExpiry =
      existingMetadata?.expiresAt !== undefined &&
      existingMetadata.expiresAt > now;

    const metadata: StorageMetadata = {
      provider: this.providerOptions.type,
      namespace,
      createdAt: existingMetadata?.createdAt ?? now,
      updatedAt: now,
      version: existingMetadata?.version ?? '1',
      ...(preserveExpiry
        ? { expiresAt: existingMetadata.expiresAt }
        : {}),
    };

    // Register the key before storing its data.
    // This prevents a successfully written value from
    // becoming undiscoverable if a later step fails.
    await this.addToIndex(namespace, key);

    await Keychain.setGenericPassword(
      String(key),
      serialized,
      {
        ...this.config.options,
        service: valueService,
      },
    );

    await this.writeMetadata(
      metadataService,
      metadata,
    );
  });
}
  /**
   * Retrieve a securely stored value.
   */
  protected async onGet<T extends StorageValue>(
    key: StorageKey,
  ): Promise<T | null> {
    
    this.getNamespaceFromKey(key);
    
    const valueService = this.toValueService(key);
   

    const credentials = await Keychain.getGenericPassword({
      service: valueService,
    });

    if (!credentials) {
      await this.removeEntry(key);
      return null;
    }

    const metadataService = this.toMetadataService(key);
    const metadata = await this.readMetadata(metadataService);

    if (this.isExpired(metadata)) {
      await this.removeEntryIfInvalid(key);
      return null;
    }

    try {
      return JSON.parse(credentials.password) as T;
    } catch {
      throw new Error(
        `Stored value for key "${key}" contains invalid JSON.`,
      );
    }
  }

  /**
   * Check whether a secure value exists.
   */
  protected async onHas(
    key: StorageKey,
  ): Promise<boolean> {
    this.getNamespaceFromKey(key);

    const valueService = this.toValueService(key);
    
    const credentials = await Keychain.getGenericPassword({ service: valueService, });

    if (!credentials) {
      await this.removeEntry(key);
      return false;
    }

    const metadataService = this.toMetadataService(key);
    const metadata = await this.readMetadata(metadataService);

    if (this.isExpired(metadata)) {
      await this.removeEntryIfInvalid(key);
      return false;
    }

    return true;
  }

  /**
   * Delete a secure value and its metadata.
   */
  protected async onDelete(
    key: StorageKey,
  ): Promise<void> {
    await this.runMutation(async () => {
      this.getNamespaceFromKey(key);

      await this.removeEntryInternal(key);
    });
  }

  /**
   * Clear values belonging to a namespace.
   */
  protected async onClear(
    namespace: StorageNamespace,
  ): Promise<void> {
    await this.runMutation(async () => {
      if (!isStorageNamespace(namespace)) {
        throw new Error('Invalid storage namespace.');
      }

      const keys = await this.readNamespaceIndex(namespace);

      // Remove values and metadata first.
      // Keep indexes if any deletion fails.
      for (const key of keys) {
        await Keychain.resetGenericPassword({
          service: this.toValueService(key),
        });

        await Keychain.resetGenericPassword({
          service: this.toMetadataService(key),
        });
      }

      // Remove the namespace index.
      await Keychain.resetGenericPassword({
        service: this.toNamespaceIndexService(namespace),
      });

      // Remove namespace from the global index.
      const namespaces = await this.readNamespaceList();

      const remaining = namespaces.filter(
        (existing) => existing !== namespace,
      );

      await this.writeNamespaceList(remaining);
    });
  }

  /**
   * Retrieve logical keys from the secure key index.
   */
  protected async onKeys(
    namespace?: StorageNamespace,
  ): Promise<StorageKey[]> {
    if (
      namespace !== undefined &&
      !isStorageNamespace(namespace)
    ) {
      throw new Error('Invalid storage namespace.');
    }

    if (namespace !== undefined) {
      return this.getValidNamespaceKeys(namespace);
    }

    const namespaces = await this.readNamespaceList();

    const result: StorageKey[] = [];

    for (const currentNamespace of namespaces) {
      const keys =
        await this.getValidNamespaceKeys(currentNamespace);

      result.push(...keys);
    }

    return result;
  }

  /**
   * Retrieve persisted metadata.
   */
  protected async onGetMetadata(
    key: StorageKey,
  ): Promise<StorageMetadata | null> {

     this.getNamespaceFromKey(key);

    const credentials = await Keychain.getGenericPassword({ service: this.toValueService(key), });

    if (!credentials) {
      await this.removeEntry(key);
      return null;
    }

    const metadata = await this.readMetadata(
      this.toMetadataService(key),
    );

    if (this.isExpired(metadata)) {
      await this.removeEntryIfInvalid(key);
      return null;
    }

    return metadata;
  }

  /**
   * Destroy provider resources.
   *
   * Stored credentials are deliberately preserved.
   */
  protected async onDestroy(): Promise<void> {
    // Keychain is a shared system service.
    // Do not remove credentials during provider destruction.
  }

  // --------------------------------------------------
  // Private helpers
  // --------------------------------------------------

    /**
   * Extract namespace from a fully qualified key.
   */
  private getNamespaceFromKey(
    key: StorageKey,
  ): StorageNamespace {
    const parsed = StorageKeyBuilder.parse(key);

    return parsed.namespace;
  }

  /**
   * Generate value service name.
   */
  private toValueService(key: StorageKey): string {
    return (`${this.valueServicePrefix}${encodeURIComponent(key)}`);
  }

  /**
   * Generate metadata service name.
   */
  private toMetadataService(key: StorageKey): string {
    return (`${this.metadataServicePrefix}${encodeURIComponent(key)}`);
  }

  private toNamespaceIndexService(
    namespace: StorageNamespace,
  ): string {
    return ( `${this.namespaceIndexPrefix}` + encodeURIComponent(namespace) );
  }

  /**
   * Read metadata from Keychain.
   */
  private async readMetadata(
    service: string,
  ): Promise<StorageMetadata | null> {
    const credentials = await Keychain.getGenericPassword({ service, });

    if (!credentials) {
      return null;
    }

    try {
      const parsed: unknown = JSON.parse( credentials.password, );

      if (
        typeof parsed !== 'object' ||
        parsed === null ||
        Array.isArray(parsed)
      ) {
        return null;
      }

      return parsed as StorageMetadata;
    } catch {
      return null;
    }
  }

  /**
   * Write metadata to Keychain.
   */
  private async writeMetadata(
    service: string,
    metadata: StorageMetadata,
  ): Promise<void> {
    await Keychain.setGenericPassword(
      'storage-metadata',
      JSON.stringify(metadata),
      {
        ...this.config.options,
        service,
      },
    );
  }
 // ==========================================================
  // 15. INDEX READ OPERATIONS
  // ==========================================================

  /**
   * Read and validate a string index.
   */
  private async readStringIndex(
    service: string,
  ): Promise<string[]> {
    const credentials =
      await Keychain.getGenericPassword({
        service,
      });

    if (!credentials) {
      return [];
    }

    let parsed: unknown;

    try {
      parsed = JSON.parse(credentials.password);
    } catch {
      throw new Error(
        `Unable to parse secure storage index: ${service}`,
      );
    }

    if (!Array.isArray(parsed)) {
      throw new Error(
        `Invalid secure storage index format: ${service}`,
      );
    }

    return [
      ...new Set(
        parsed.filter(
          (entry): entry is string =>
            typeof entry === 'string' &&
            entry.length > 0 &&
            entry.trim() === entry &&
            !entry.includes('\0'),
        ),
      ),
    ];
  }

  /**
   * Read a namespace's fully qualified keys.
   */
  private async readNamespaceIndex(
    namespace: StorageNamespace,
  ): Promise<StorageKey[]> {
    const values = await this.readStringIndex(
      this.toNamespaceIndexService(namespace),
    );

    const result: StorageKey[] = [];

    for (const value of values) {
      try {
        const parsed = StorageKeyBuilder.parse(value);

        if (parsed.namespace === namespace) {
          result.push(value as StorageKey);
        }
      } catch {
        // Ignore invalid index entries.
      }
    }

    return result;
  }

  /**
   * Read all registered namespaces.
   */
  private async readNamespaceList(): Promise<StorageNamespace[]> {
    const values = await this.readStringIndex(
      this.globalNamespaceIndexService,
    );

    const result: StorageNamespace[] = [];

    for (const value of values) {
      if (isStorageNamespace(value)) {
        result.push(value);
      }
    }

    return result;
  }

  // ==========================================================
  // 16. INDEX WRITE OPERATIONS
  // ==========================================================

  private async writeStringIndex(
    service: string,
    values: readonly string[],
    username: string,
  ): Promise<void> {
    const uniqueValues = [...new Set(values)];

    if (uniqueValues.length === 0) {
      await Keychain.resetGenericPassword({
        service,
      });

      return;
    }

    await Keychain.setGenericPassword(
      username,
      JSON.stringify(uniqueValues),
      {
        ...this.config.options,
        service,
      },
    );
  }

  private async writeNamespaceIndex(
    namespace: StorageNamespace,
    keys: readonly StorageKey[],
  ): Promise<void> {
    await this.writeStringIndex(
      this.toNamespaceIndexService(namespace),
      keys,
      'storage-namespace-index',
    );
  }

  private async writeNamespaceList(
    namespaces: readonly StorageNamespace[],
  ): Promise<void> {
    await this.writeStringIndex(
      this.globalNamespaceIndexService,
      namespaces,
      'storage-global-index',
    );
  }


  private async removeEntryIfInvalid(
  key: StorageKey,
): Promise<void> {
  await this.runMutation(async () => {
    const credentials =
      await Keychain.getGenericPassword({
        service: this.toValueService(key),
      });

    if (!credentials) {
      await this.removeEntryInternal(key);
      return;
    }

    const metadata = await this.readMetadata(
      this.toMetadataService(key),
    );

    if (this.isExpired(metadata)) {
      await this.removeEntryInternal(key);
    }
  });
}

  // ==========================================================
  // 17. INDEX MUTATION
  // ==========================================================

  /**
   * Serialize index modifications.
   */
  private async runMutation<T>(
    operation: () => Promise<T>,
  ): Promise<T> {
    const result = this.mutationPromise.then(
      operation,
      operation,
    );

    this.mutationPromise = result.then(
      () => undefined,
      () => undefined,
    );

    return result;
  }

  /**
   * Add a key to its namespace index and register
   * that namespace in the global index.
   */
  private async addToIndex(
    namespace: StorageNamespace,
    key: StorageKey,
  ): Promise<void> {
    const keys = await this.readNamespaceIndex(namespace);

    if (!keys.includes(key)) {
      keys.push(key);

      await this.writeNamespaceIndex(
        namespace,
        keys,
      );
    }

    const namespaces = await this.readNamespaceList();

    if (!namespaces.includes(namespace)) {
      namespaces.push(namespace);

      await this.writeNamespaceList(namespaces);
    }
  }

  /**
   * Remove a key from its namespace index.
   *
   * If the namespace becomes empty, remove it from
   * the global namespace index.
   */
  private async removeFromIndex(
  namespace: StorageNamespace,
  key: StorageKey,
): Promise<void> {
  const keys = await this.readNamespaceIndex(namespace);

  const remainingKeys = keys.filter(
    (existing) => existing !== key,
  );

  if (remainingKeys.length === keys.length) {
    return;
  }

  await this.writeNamespaceIndex(
    namespace,
    remainingKeys,
  );

  if (remainingKeys.length === 0) {
    const namespaces = await this.readNamespaceList();

    const remainingNamespaces = namespaces.filter(
      (existing) => existing !== namespace,
    );

    await this.writeNamespaceList(
      remainingNamespaces,
    );
  }
}

  private async removeEntryInternal(
  key: StorageKey,
): Promise<void> {
  const namespace = this.getNamespaceFromKey(key);

  await Keychain.resetGenericPassword({
    service: this.toValueService(key),
  });

  await Keychain.resetGenericPassword({
    service: this.toMetadataService(key),
  });

  await this.removeFromIndex(namespace, key);
}

  // ==========================================================
  // 18. ENTRY CLEANUP
  // ==========================================================

  private async removeEntry(
    key: StorageKey,
  ): Promise<void> {
     await this.runMutation(async () => {
      await this.removeEntryInternal(key);
    });
  }

  // ==========================================================
  // 19. VALID KEY RETRIEVAL
  // ==========================================================

  /**
   * Return only keys that still have valid credentials.
   *
   * Stale and expired entries are cleaned up.
   */
  private async getValidNamespaceKeys(
    namespace: StorageNamespace,
  ): Promise<StorageKey[]> {
    const indexedKeys =
      await this.readNamespaceIndex(namespace);

    const result: StorageKey[] = [];

    for (const key of indexedKeys) {
      if (await this.onHas(key)) {
        result.push(key);
      }
    }

    return result;
  }

  // ==========================================================
  // 20. EXPIRY
  // ==========================================================

  private isExpired(
    metadata: StorageMetadata | null,
  ): boolean {
    return (
      metadata?.expiresAt !== undefined &&
      metadata.expiresAt <= Date.now()
    );
  }
}