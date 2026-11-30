
import type { IStorageProvider } from '../../../foundation/interfaces';

import type {
  StorageKey,
  StorageNamespace,
  StorageValue,
} from '../../../foundation/types';

import { StorageKeyBuilder } from '../../../core/StorageKeyBuilder';

import { createStorageKey } from '../../../foundation/types/StorageKey';

export class PersistentCacheAdapter {
  private readonly provider: IStorageProvider;
  private readonly namespace: StorageNamespace;
  private readonly prefix: string;

  constructor(
    provider: IStorageProvider,
    namespace: StorageNamespace,
    prefix = 'cache',
  ) {
    if (!provider) {
      throw new Error(
        'Persistent cache requires a storage provider.',
      );
    }

    if (!prefix || prefix.trim() !== prefix) {
      throw new Error(
        'Invalid persistent cache prefix.',
      );
    }

    // Validate the prefix using the logical storage-key rules.
    createStorageKey(prefix);

    this.provider = provider;
    this.namespace = namespace;
    this.prefix = prefix;
  }

  /**
   * Builds a provider-compatible cache key.
   *
   * The original cache key is encoded before being combined
   * with the cache prefix.
   */
  private buildKey(key: string): StorageKey {
    if (!key || key.trim() !== key) {
      throw new Error('Invalid cache key.');
    }

    let encodedKey: string;

    try {
      encodedKey = encodeURIComponent(key).replace(
        /\./g,
        '%2E',
      );
    } catch {
      throw new Error('Cache key contains invalid characters.');
    }

    const logicalKey = createStorageKey(
      `${this.prefix}.${encodedKey}`,
    );

    return StorageKeyBuilder.build(
      this.namespace,
      logicalKey,
    );
  }

  async set<T extends StorageValue>(
    key: string,
    value: T,
  ): Promise<void> {
    await this.provider.set(
      this.buildKey(key),
      value,
    );
  }

  async get<T extends StorageValue>(
    key: string,
  ): Promise<T | null> {
    return this.provider.get<T>(
      this.buildKey(key),
    );
  }

  async has(key: string): Promise<boolean> {
    return this.provider.has(
      this.buildKey(key),
    );
  }

  async delete(key: string): Promise<void> {
    await this.provider.delete(
      this.buildKey(key),
    );
  }

  /**
   * Clears only entries belonging to this cache prefix
   * inside this adapter's namespace.
   */
  async clear(): Promise<void> {
    const keys = await this.provider.keys(
      this.namespace,
    );

    const cachePrefix =
      `${this.namespace}.${this.prefix}.`;

    const cacheKeys = keys.filter(key =>
      String(key).startsWith(cachePrefix),
    );

    await Promise.all(
      cacheKeys.map(key =>
        this.provider.delete(key),
      ),
    );
  }
}
