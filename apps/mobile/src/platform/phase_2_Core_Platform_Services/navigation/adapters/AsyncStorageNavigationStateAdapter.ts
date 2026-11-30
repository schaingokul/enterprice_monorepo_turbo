import AsyncStorage from '@react-native-async-storage/async-storage';
import type { InitialState } from '@react-navigation/native';

import type {
  NavigationStatePersistenceAdapter,
} from '../services/NavigationStatePersistence';

const STORAGE_KEY = '@hrms/navigation-state/v1';
const STORAGE_VERSION = 1;

interface PersistedNavigationState {
  readonly version: number;
  readonly state: InitialState;
}

/** AsyncStorage implementation for durable navigation checkpoints. */
export class AsyncStorageNavigationStateAdapter
  implements NavigationStatePersistenceAdapter {
  async load(): Promise<InitialState | undefined> {
    const serialized = await AsyncStorage.getItem(STORAGE_KEY);
    if (!serialized) return undefined;

    try {
      const value: unknown = JSON.parse(serialized);

      if (
        !this.isRecord(value) ||
        value.version !== STORAGE_VERSION ||
        !this.isNavigationState(value.state)
      ) {
        await this.clear();
        return undefined;
      }

      return value.state as InitialState;
    } catch {
      await this.clear();
      return undefined;
    }
  }

  async save(state: InitialState): Promise<void> {
    const envelope: PersistedNavigationState = {
      version: STORAGE_VERSION,
      state,
    };

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(envelope),
    );
  }

  async clear(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEY);
  }

  private isNavigationState(value: unknown): boolean {
    return this.isRecord(value) && Array.isArray(value.routes);
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
  }
}
