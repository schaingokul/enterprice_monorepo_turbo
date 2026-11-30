import type { StorageKey, StorageValue } from '../types';

export interface ICache {
  /**
   * Store a value in the cache.
   */
  set<T extends StorageValue>(
    key: StorageKey,
    value: T,
    ttl?: number,
  ): Promise<void>;

  /**
   * Retrieve a cached value.
   * Returns undefined when the key is not cached or has expired.
   */
  get<T extends StorageValue>(
    key: StorageKey,
  ): Promise<T | undefined>;

  /**
   * Check whether a valid cached entry exists.
   */
  has(key: StorageKey): Promise<boolean>;

  /**
   * Remove a cached entry.
   */
  delete(key: StorageKey): Promise<void>;

  /**
   * Clear all entries from this cache instance.
   */
  clear(): Promise<void>;

  /**
   * Retrieve all cached keys.
   */
  keys(): Promise<StorageKey[]>;

  /**
   * Return the number of valid cached entries.
   */
  size(): Promise<number>;
}