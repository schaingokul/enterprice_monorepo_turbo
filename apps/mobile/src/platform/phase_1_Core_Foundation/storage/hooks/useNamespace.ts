
import type { StorageValue } from '../foundation';
import type { StorageService } from '../core/StorageService';

/**
 * Namespace Storage Helper
 *
 * Provides logical key grouping within a StorageService.
 *
 * Tenant namespace isolation is handled separately
 * by StorageContext and StorageManager.
 */
export function useNamespace(
  storage: StorageService,
  namespace: string,
) {
  /**
   * Build a logical namespaced key.
   */
  const buildKey = (key: string): string => {
    return `${namespace}:${key}`;
  };

  return {
    /**
     * Retrieve a namespaced value.
     */
    get<T extends StorageValue>(key: string) {
      return storage.get<T>(buildKey(key));
    },

    /**
     * Store a namespaced value.
     */
    set<T extends StorageValue>(key: string, value: T) {
      return storage.set(buildKey(key), value);
    },

    /**
     * Delete a namespaced value.
     */
    delete(key: string) {
      return storage.delete(buildKey(key));
    },
  };
}
