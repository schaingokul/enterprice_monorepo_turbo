// hooks/useStorage.ts

import { useCallback } from 'react';

import type { StorageValue } from '../foundation';
import type { StorageService } from '../core/StorageService';

export function useStorage(storage: StorageService) {
   const get = useCallback(
    async <T extends StorageValue>(key: string) => {
      return storage.get<T>(key);
    },
    [storage],
  );

    const set = useCallback(
    async <T extends StorageValue>(key: string, value: T) => {
      return storage.set(key, value);
    },
    [storage],
  );

   const remove = useCallback(
    async (key: string) => {
      return storage.delete(key);
    },
    [storage],
  );

  const update = useCallback(
    async <T extends StorageValue>(key: string, value: Partial<T>) => {
      return storage.update(key, value);
    },
    [storage],
  );

  const has = useCallback(
    async (key: string) => {
      return storage.has(key);
    },
    [storage],
  );

  const deleteItem = useCallback(
    async (key: string) => {
      return storage.delete(key);
    },
    [storage],
  );

  const clear = useCallback(
    async () => {
      return storage.clear();
    },
    [storage],
  );

  return {
    get,
    set,
    update,
    has,
    remove,
    delete: deleteItem,
    clear,
  };
}
