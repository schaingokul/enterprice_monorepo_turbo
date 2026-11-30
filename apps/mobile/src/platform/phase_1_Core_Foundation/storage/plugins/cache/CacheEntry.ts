
export interface CacheEntry<T = unknown> {
  readonly key: string;
  value: T;

  readonly createdAt: number;
  updatedAt: number;

  expiresAt: number | null;

  lastAccessedAt: number;
  accessCount: number;
}

export function createCacheEntry<T>(
  key: string,
  value: T,
  ttl: number,
): CacheEntry<T> {
  if (!key || key.trim() !== key) {
    throw new Error(
      'Cache entry key cannot be empty or contain surrounding whitespace',
    );
  }

  if (!Number.isFinite(ttl) || ttl < 0) {
    throw new Error(
      'Cache entry TTL must be finite and non-negative',
    );
  }

  const now = Date.now();

  return {
    key,
    value,

    createdAt: now,
    updatedAt: now,

    // TTL of zero means no expiration.
    expiresAt: ttl > 0 ? now + ttl : null,

    lastAccessedAt: now,
    accessCount: 0,
  };
}

export function isCacheEntryExpired<T>(
  entry: CacheEntry<T>,
  now: number = Date.now(),
): boolean {
  if (entry.expiresAt === null) {
    return false;
  }

  return now >= entry.expiresAt;
}
