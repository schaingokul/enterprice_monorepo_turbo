
import type { IStoragePlugin } from '../foundation';

/**
 * Thrown when one or more plugins fail during registry cleanup.
 *
 * Successfully destroyed plugins are removed.
 * Failed plugins remain registered so cleanup can be retried.
 */
export class PluginRegistryClearError extends Error {
  public readonly errors: readonly unknown[];

  constructor(errors: readonly unknown[]) {
    super(
      `Failed to destroy ${errors.length} registered plugin(s).`,
    );

    this.name = 'PluginRegistryClearError';
    this.errors = errors;
  }
}

export class PluginRegistry {
  private readonly plugins = new Map<string, IStoragePlugin>();

  private readonly initializedPlugins = new Set<string>();

  private readonly initializationPromises = new Map<
    string,
    Promise<void>
  >();

  private readonly removalPromises = new Map<
    string,
    Promise<void>
  >();

  private clearingPromise?: Promise<void>;

  /**
   * Register a plugin.
   * Registration does not automatically initialize the plugin.
   */
  register(plugin: IStoragePlugin): void {
    if (this.clearingPromise) {
      throw new Error(
        'Cannot register plugins while the registry is being cleared.',
      );
    }

    if (!plugin || typeof plugin.name !== 'string') {
      throw new Error('Invalid storage plugin');
    }

    const name = plugin.name;

    if (!name || name.trim() !== name) {
      throw new Error(
        'Plugin name must be a non-empty string without surrounding whitespace',
      );
    }

    if (this.plugins.has(name)) {
      throw new Error(
        `Plugin "${name}" is already registered`,
      );
    }

    if (this.removalPromises.has(name)) {
      throw new Error(
        `Plugin "${name}" is currently being removed`,
      );
    }

    this.plugins.set(name, plugin);
  }

  /**
   * Initialize a registered plugin.
   * Concurrent initialization requests share one operation.
   */
  async initialize(name: string): Promise<void> {
    if (this.clearingPromise) {
      throw new Error(
        'Cannot initialize plugins while the registry is being cleared.',
      );
    }

    if (this.removalPromises.has(name)) {
      throw new Error(
        `Cannot initialize plugin "${name}" while it is being removed`,
      );
    }

    const plugin = this.getOrThrow(name);

    if (this.initializedPlugins.has(name)) {
      return;
    }

    const existingInitialization =
      this.initializationPromises.get(name);

    if (existingInitialization) {
      return existingInitialization;
    }

    const initialization = Promise.resolve().then(async () => {
      await plugin.initialize();
      this.initializedPlugins.add(name);
    });

    this.initializationPromises.set(name, initialization);

    try {
      await initialization;
    } finally {
      if (
        this.initializationPromises.get(name) === initialization
      ) {
        this.initializationPromises.delete(name);
      }
    }
  }

  /**
   * Retrieve a plugin by its registered name.
   */
  get(name: string): IStoragePlugin | undefined {
    return this.plugins.get(name);
  }

  /**
   * Retrieve a plugin or throw if it is not registered.
   */
  getOrThrow(name: string): IStoragePlugin {
    const plugin = this.get(name);

    if (!plugin) {
      throw new Error(
        `Plugin "${name}" is not registered`,
      );
    }

    return plugin;
  }

  /**
   * Check whether a plugin is registered.
   */
  has(name: string): boolean {
    return this.plugins.has(name);
  }

  /**
   * Check whether a plugin has been initialized.
   */
  isInitialized(name: string): boolean {
    return this.initializedPlugins.has(name);
  }

  /**
   * Remove a plugin and destroy its resources.
   * Concurrent removal requests share one operation.
   */
  async remove(name: string): Promise<void> {
    const existingRemoval = this.removalPromises.get(name);

    if (existingRemoval) {
      return existingRemoval;
    }

    const plugin = this.plugins.get(name);

    if (!plugin) {
      return;
    }

    const removal = this.removeInternal(name, plugin);

    this.removalPromises.set(name, removal);

    try {
      await removal;
    } finally {
      if (this.removalPromises.get(name) === removal) {
        this.removalPromises.delete(name);
      }
    }
  }

  /**
   * Internal plugin removal.
   */
  private async removeInternal(
    name: string,
    plugin: IStoragePlugin,
  ): Promise<void> {
    const pendingInitialization =
      this.initializationPromises.get(name);

    if (pendingInitialization) {
      try {
        await pendingInitialization;
      } catch {
        // Initialization failed.
        // Still attempt plugin cleanup.
      }
    }

    await plugin.destroy();

    if (this.plugins.get(name) === plugin) {
      this.plugins.delete(name);
      this.initializedPlugins.delete(name);
    }
  }

  /**
   * List registered plugin names.
   */
  list(): string[] {
    return Array.from(this.plugins.keys());
  }

  /**
   * Retrieve all registered plugins.
   */
  getAll(): IStoragePlugin[] {
    return Array.from(this.plugins.values());
  }

  /**
   * Destroy all registered plugins and clear the registry.
   *
   * Prevents registration and initialization while clearing.
   * Attempts to destroy every plugin, even if one fails.
   */
  clear(): Promise<void> {
    if (this.clearingPromise) {
      return this.clearingPromise;
    }

    const clearing = Promise.resolve().then(
      () => this.clearInternal(),
    );

    const trackedClearing = clearing.finally(() => {
      if (this.clearingPromise === trackedClearing) {
        this.clearingPromise = undefined;
      }
    });

    this.clearingPromise = trackedClearing;

    return trackedClearing;
  }

  /**
   * Internal registry cleanup.
   */
  private async clearInternal(): Promise<void> {
    const names = this.list();
    const errors: unknown[] = [];

    for (const name of names) {
      try {
        await this.remove(name);
      } catch (error) {
        errors.push(error);
      }
    }

    if (errors.length > 0) {
      throw new PluginRegistryClearError(errors);
    }
  }
}
