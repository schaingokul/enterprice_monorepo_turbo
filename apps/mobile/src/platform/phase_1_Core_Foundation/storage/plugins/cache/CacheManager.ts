
import { MemoryCache } from './memory/MemoryCache';

import type { CacheConfig } from './CacheConfig';

import type { StorageValue } from '../../foundation/types';

import type { PersistentCache } from './persistent/PersistentCache';

export class CacheManager {
  private readonly memoryCache: MemoryCache;
  private readonly persistentCache?: PersistentCache;

  private readonly config: CacheConfig;

  private readonly memoryEnabled: boolean;
  private readonly persistentEnabled: boolean;

  constructor(
    config: CacheConfig,
    persistentCache?: PersistentCache,
  ) {
    this.config = config;

    this.memoryEnabled =
      config.enabled &&
      config.memory.enabled &&
      (config.strategy === 'memory' ||
        config.strategy === 'two-level');

    this.persistentEnabled =
      config.enabled &&
      config.persistent.enabled &&
      (config.strategy === 'persistent' ||
        config.strategy === 'two-level');

    if (this.persistentEnabled && !persistentCache) {
      throw new Error(
        'PersistentCache instance is required for the selected cache strategy',
      );
    }

    this.memoryCache = new MemoryCache(config.memory);
    this.persistentCache = persistentCache;
  }

  async set<T extends StorageValue>(
    key: string,
    value: T,
    ttl?: number,
  ): Promise<void> {
    if (!this.config.enabled) {
      return;
    }

    // Memory-only strategy
    if (this.config.strategy === 'memory') {
      if (this.memoryEnabled) {
        this.memoryCache.set(key, value, ttl);
      }

      return;
    }

    // Persistent-only strategy
    if (this.config.strategy === 'persistent') {
      if (this.persistentEnabled && this.persistentCache) {
        await this.persistentCache.set(key, value, ttl);
      }

      return;
    }

    // Two-level strategy: persist first.
    if (this.persistentEnabled && this.persistentCache) {
      await this.persistentCache.set(key, value, ttl);
    }

    if (this.memoryEnabled) {
      this.memoryCache.set(key, value, ttl);
    }
  }

  async get<T extends StorageValue>(
    key: string,
  ): Promise<T | undefined> {
    if (!this.config.enabled) {
      return undefined;
    }

    // Memory-only strategy
    if (this.config.strategy === 'memory') {
      return this.memoryEnabled
        ? this.memoryCache.get<T>(key)
        : undefined;
    }

    // Persistent-only strategy
    if (this.config.strategy === 'persistent') {
      if (!this.persistentEnabled || !this.persistentCache) {
        return undefined;
      }

      const entry =
        await this.persistentCache.getEntry<T>(key);

      return entry === null ? undefined : entry.value;
    }

    // Two-level strategy: check memory first.
    if (this.memoryEnabled) {
      const memoryValue = this.memoryCache.get<T>(key);

      if (memoryValue !== undefined) {
        return memoryValue;
      }
    }

    if (!this.persistentEnabled || !this.persistentCache) {
      return undefined;
    }

    const entry =
      await this.persistentCache.getEntry<T>(key);

    if (entry === null) {
      return undefined;
    }

    // Restore persistent value into memory.
    if (this.memoryEnabled) {
      const remainingTTL =
        entry.expiresAt === null
          ? undefined
          : Math.max(0, entry.expiresAt - Date.now());

      const memoryTTL =
        remainingTTL === undefined
          ? this.config.memory.defaultTTL
          : Math.min(
              remainingTTL,
              this.config.memory.defaultTTL === 0
                ? remainingTTL
                : this.config.memory.defaultTTL,
            );

      if (remainingTTL === undefined || remainingTTL > 0) {
        this.memoryCache.set(
          key,
          entry.value,
          memoryTTL,
        );
      }
    }

    return entry.value;
  }

  async exists(key: string): Promise<boolean> {
    if (!this.config.enabled) {
      return false;
    }

    if (this.config.strategy === 'memory') {
      return this.memoryEnabled && this.memoryCache.has(key);
    }

    if (this.config.strategy === 'persistent') {
      return this.persistentEnabled && this.persistentCache
        ? this.persistentCache.has(key)
        : false;
    }

    if (this.memoryEnabled && this.memoryCache.has(key)) {
      return true;
    }

    return this.persistentEnabled && this.persistentCache
      ? this.persistentCache.has(key)
      : false;
  }

  async remove(key: string): Promise<void> {
    if (!this.config.enabled) {
      return;
    }

    if (this.memoryEnabled) {
      this.memoryCache.delete(key);
    }

    if (this.persistentEnabled && this.persistentCache) {
      await this.persistentCache.delete(key);
    }
  }

  async clear(): Promise<void> {
    if (!this.config.enabled) {
      return;
    }

    if (this.memoryEnabled) {
      this.memoryCache.clear();
    }

    if (this.persistentEnabled && this.persistentCache) {
      await this.persistentCache.clear();
    }
  }

  clearMemory(): void {
    this.memoryCache.clear();
  }

  getSize(): number {
    return this.memoryEnabled
      ? this.memoryCache.size()
      : 0;
  }

  getKeys(): string[] {
    return this.memoryEnabled
      ? this.memoryCache.keys()
      : [];
  }

  cleanup(): number {
    return this.memoryEnabled
      ? this.memoryCache.removeExpiredEntries()
      : 0;
  }
}
