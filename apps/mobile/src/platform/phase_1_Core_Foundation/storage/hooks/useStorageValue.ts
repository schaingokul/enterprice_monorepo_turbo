
import { useEffect, useState } from 'react';

import type { StorageValue } from '../foundation';
import type { StorageService } from '../core/StorageService';

export function useStorageValue<T extends StorageValue>(
  storage: StorageService,
  key: string,
): T | undefined {
  const [value, setValue] = useState<T | undefined>(undefined);

  useEffect(() => {
    let isActive = true;

    const load = async (): Promise<void> => {
      try {
        const result = await storage.get<T>(key);

        if (!isActive) {
          return;
        }

        if (result.success && result.found) {
          setValue(result.data);
        } else {
          setValue(undefined);
        }
      } catch (error) {
        if (isActive) {
          setValue(undefined);
        }

        console.error(
          '[useStorageValue] Failed to load storage value:',
          error,
        );
      }
    };

    void load();

    return () => {
      isActive = false;
    };
  }, [storage, key]);

  return value;
}
