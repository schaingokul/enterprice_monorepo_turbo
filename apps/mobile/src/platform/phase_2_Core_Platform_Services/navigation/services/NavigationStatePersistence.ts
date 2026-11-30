import type { InitialState } from '@react-navigation/native';

export interface NavigationStatePersistenceAdapter {
  load(): Promise<InitialState | undefined>;
  save(state: InitialState): Promise<void>;
  clear(): Promise<void>;
}

type NavigationHotStateGlobal = typeof globalThis & {
  __hrmsNavigationStateV1__?: InitialState;
};

const getHotStateGlobal = (): NavigationHotStateGlobal =>
  globalThis as NavigationHotStateGlobal;

/**
 * Restores navigation state from persistent storage and keeps a
 * hot-reload checkpoint on globalThis so Fast Refresh module reloads
 * within the same JS runtime retain the current route and stack.
 */
export class NavigationStatePersistence {
  private currentState?: InitialState;

  private restored = false;

  private restorePromise?: Promise<InitialState | undefined>;

  private saveQueue: Promise<void> = Promise.resolve();

  constructor(
    private readonly adapter: NavigationStatePersistenceAdapter,
  ) {
    this.currentState = getHotStateGlobal().__hrmsNavigationStateV1__;
    this.restored = this.currentState !== undefined;
  }

  async restore(
    isCompatible?: (state: InitialState) => boolean,
  ): Promise<InitialState | undefined> {
    if (this.restored) {
      if (!this.currentState || !isCompatible || isCompatible(this.currentState)) {
        return this.currentState;
      }

      await this.clear();
      return undefined;
    }

    if (this.restorePromise) {
      return this.restorePromise;
    }

    this.restorePromise = this.loadState(isCompatible);

    try {
      return await this.restorePromise;
    } finally {
      this.restorePromise = undefined;
    }
  }

  getState(): InitialState | undefined {
    return this.currentState ??
      getHotStateGlobal().__hrmsNavigationStateV1__;
  }

  async setState(state: InitialState | undefined): Promise<void> {
    if (!state) {
      return;
    }

    this.currentState = state;
    this.restored = true;
    getHotStateGlobal().__hrmsNavigationStateV1__ = state;

    const save = this.saveQueue
      .catch(() => undefined)
      .then(() => this.adapter.save(state));

    this.saveQueue = save.catch(error => {
      // Navigation must continue if persistence is temporarily unavailable.
      console.warn(
        '[NavigationStatePersistence] Could not save navigation state.',
        error,
      );
    });

    await this.saveQueue;
  }

  async clear(): Promise<void> {
    this.currentState = undefined;
    this.restored = true;
    delete getHotStateGlobal().__hrmsNavigationStateV1__;

    const clear = this.saveQueue
      .catch(() => undefined)
      .then(() => this.adapter.clear());

    this.saveQueue = clear.catch(error => {
      console.warn(
        '[NavigationStatePersistence] Could not clear saved navigation state.',
        error,
      );
    });

    await this.saveQueue;
  }

  private async loadState(
    isCompatible?: (state: InitialState) => boolean,
  ): Promise<InitialState | undefined> {
    try {
      this.currentState = await this.adapter.load();

      if (
        this.currentState &&
        isCompatible &&
        !isCompatible(this.currentState)
      ) {
        this.currentState = undefined;
        delete getHotStateGlobal().__hrmsNavigationStateV1__;
        await this.adapter.clear();
      }

      if (this.currentState) {
        getHotStateGlobal().__hrmsNavigationStateV1__ =
          this.currentState;
      }
    } catch (error) {
      // A storage failure should fall back to the configured initial route.
      this.currentState = undefined;
      console.warn(
        '[NavigationStatePersistence] Could not restore navigation state.',
        error,
      );
    }

    this.restored = true;
    return this.currentState;
  }
}
