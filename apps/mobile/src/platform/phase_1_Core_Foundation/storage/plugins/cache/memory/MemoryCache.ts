
import type { CacheEntry } from '../CacheEntry';
import {
  createCacheEntry,
  isCacheEntryExpired,
} from '../CacheEntry';
import type { MemoryCacheConfig } from '../CacheConfig';
import { MemoryCachePolicy } from './MemoryCachePolicy';

export class MemoryCache {
  private readonly store: Map<string, CacheEntry>;
  private readonly policy: MemoryCachePolicy;
  private readonly config: MemoryCacheConfig;

  constructor(config: MemoryCacheConfig) {
    if (
      !Number.isInteger(config.maxEntries) ||
      config.maxEntries <= 0
    ) {
      throw new Error('Memory cache maxEntries must be a positive integer');
    }

    if (
      !Number.isFinite(config.defaultTTL) ||
      config.defaultTTL < 0
    ) {
      throw new Error('Memory cache defaultTTL must be finite and non-negative');
    }

    this.store = new Map<string, CacheEntry>();
    this.policy = new MemoryCachePolicy();
    this.config = config;
  }

  set<T>(
    key: string,
    value: T,
    ttl: number = this.config.defaultTTL,
  ): void {
    if (!this.config.enabled) {
      return;
    }

    if (!key || key.trim() !== key) {
      throw new Error('Cache key cannot be empty or contain surrounding whitespace');
    }

    if (!Number.isFinite(ttl) || ttl < 0) {
      throw new Error('Cache TTL must be finite and non-negative');
    }

    this.removeExpiredEntries();

    const now = Date.now();
    const existingEntry = this.store.get(key);

    if (existingEntry) {
      existingEntry.value = value;
      existingEntry.updatedAt = now;
      existingEntry.lastAccessedAt = now;
      existingEntry.accessCount = 0;
      existingEntry.expiresAt = ttl > 0 ? now + ttl : null;
      return;
    }

    while (this.store.size >= this.config.maxEntries) {
      const keyToRemove =
        this.policy.evictLeastRecentlyUsed(this.store);

      if (keyToRemove === null) {
        break;
      }

      this.store.delete(keyToRemove);
    }

    this.store.set(key, createCacheEntry(key, value, ttl));
  }

  get<T>(key: string): T | undefined {
    const entry = this.store.get(key);

    if (!entry) {
      return undefined;
    }

    if (isCacheEntryExpired(entry)) {
      this.store.delete(key);
      return undefined;
    }

    entry.lastAccessedAt = Date.now();
    entry.accessCount += 1;

    return entry.value as T;
  }

  has(key: string): boolean {
    const entry = this.store.get(key);

    if (!entry) {
      return false;
    }

    if (isCacheEntryExpired(entry)) {
      this.store.delete(key);
      return false;
    }

    return true;
  }

  delete(key: string): boolean {
    return this.store.delete(key);
  }

  clear(): void {
    this.store.clear();
  }

  removeExpiredEntries(): number {
    let removedCount = 0;

    for (const [key, entry] of this.store.entries()) {
      if (isCacheEntryExpired(entry)) {
        this.store.delete(key);
        removedCount++;
      }
    }

    return removedCount;
  }

  size(): number {
    this.removeExpiredEntries();
    return this.store.size;
  }

  keys(): string[] {
    this.removeExpiredEntries();
    return Array.from(this.store.keys());
  }

  getEntry(key: string): CacheEntry | undefined {
    const entry = this.store.get(key);

    if (!entry) {
      return undefined;
    }

    if (isCacheEntryExpired(entry)) {
      this.store.delete(key);
      return undefined;
    }

    return { ...entry };
  }
}
