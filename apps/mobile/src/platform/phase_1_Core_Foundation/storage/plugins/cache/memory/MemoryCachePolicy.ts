
import type { CacheEntry } from '../CacheEntry';

export class MemoryCachePolicy {
  evictLeastRecentlyUsed<T>(
    entries: ReadonlyMap<string, CacheEntry<T>>,
  ): string | null {
    if (entries.size === 0) {
      return null;
    }

    let leastRecentlyUsedKey: string | null = null;
    let oldestAccessTime = Infinity;

    for (const [key, entry] of entries) {
      if (entry.lastAccessedAt < oldestAccessTime) {
        oldestAccessTime = entry.lastAccessedAt;
        leastRecentlyUsedKey = key;
      }
    }

    return leastRecentlyUsedKey;
  }
}
