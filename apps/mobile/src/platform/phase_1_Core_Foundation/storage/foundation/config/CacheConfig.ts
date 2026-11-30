
/**
 * Cache plugin configuration.
 */
export interface CacheConfig {
  /**
   * Enable the overall cache layer.
   */
  readonly enabled: boolean;

  /**
   * Maximum number of entries allowed in memory cache.
   */
  readonly maxEntries?: number;

  /**
   * Default cache expiration time in milliseconds.
   * An omitted value means no default expiration.
   */
  readonly ttl?: number;

  /**
   * Automatically remove expired cache entries.
   */
  readonly autoCleanup?: boolean;

  /**
   * Cleanup interval in milliseconds.
   */
  readonly cleanupInterval?: number;

  /**
   * Enable in-memory caching.
   */
  readonly memoryCache?: boolean;

  /**
   * Cache values retrieved through storage reads.
   */
  readonly cacheReads?: boolean;

  /**
   * Update the cache after successful persistent writes.
   * Persistent storage remains the source of truth.
   */
  readonly cacheWrites?: boolean;
}
