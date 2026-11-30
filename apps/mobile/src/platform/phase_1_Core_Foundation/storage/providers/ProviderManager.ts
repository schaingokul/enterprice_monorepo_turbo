
import type { StorageConfig } from '../foundation/config';

import { ProviderFactory } from './ProviderFactory';
import type { ProviderFactoryOptions } from './ProviderFactory';

import { ProviderConfigMapper } from './ProviderConfigMapper';
import { ProviderRegistry } from '../registry';

export class ProviderManager {
  private initialized = false;
  private destroying = false;

  private initializationPromise: Promise<void> | null = null;
  private destructionPromise: Promise<void> | null = null;

  /**
   * Tracks providers owned by this manager.
   *
   * A provider is tracked immediately after registration,
   * not after initialization.
   */
  private readonly managedProviderNames = new Set<string>();

  constructor(
    private readonly config: StorageConfig,
    private readonly registry: ProviderRegistry,
  ) {}

  /**
   * Initializes all enabled providers.
   *
   * This manager is engine-level and does not belong
   * to an individual tenant or namespace.
   */
  public async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    if (this.destroying) {
      throw new Error(
        'Cannot initialize providers while destruction is in progress.',
      );
    }

    // Return the existing operation before checking
    // managed providers. This allows concurrent callers
    // to wait for the same initialization.
    if (this.initializationPromise) {
      return this.initializationPromise;
    }

    if (this.managedProviderNames.size > 0) {
      throw new Error(
        'Previous provider cleanup is incomplete. Destroy remaining managed providers before retrying initialization.',
      );
    }

    const operation = this.initializeProviders();

    this.initializationPromise = operation;

    try {
      await operation;
    } finally {
      if (this.initializationPromise === operation) {
        this.initializationPromise = null;
      }
    }
  }

  /**
   * Creates, registers and initializes configured providers.
   */
  private async initializeProviders(): Promise<void> {
    try {
      const providerConfigs = this.config.providers ?? [];

      for (const providerConfig of providerConfigs) {
        if (providerConfig.enabled === false) {
          continue;
        }

        if (this.registry.has(providerConfig.name)) {
          throw new Error(
            `Provider "${providerConfig.name}" is already registered.`,
          );
        }

        const options: ProviderFactoryOptions =
          ProviderConfigMapper.map(
            providerConfig,
            this.config.platform,
          );

        const provider = ProviderFactory.create(options);

        this.registry.register(provider);

        // Track ownership immediately after registration.
        this.managedProviderNames.add(provider.name);

        await this.registry.initialize(provider.name);
      }

      this.initialized = true;
    } catch (error) {
      const cleanupErrors: unknown[] = [];

      const names = Array.from(
        this.managedProviderNames,
      ).reverse();

      for (const name of names) {
        try {
          await this.registry.remove(name);
          this.managedProviderNames.delete(name);
        } catch (cleanupError) {
          cleanupErrors.push(cleanupError);
        }
      }

      this.initialized = false;

      if (cleanupErrors.length > 0) {
        throw new AggregateError(
          [error, ...cleanupErrors],
          'Provider initialization failed and cleanup was incomplete.',
        );
      }

      throw error;
    }
  }

  public isInitialized(): boolean {
    return this.initialized;
  }

  /**
   * Destroys all providers owned by this manager.
   *
   * This should normally happen when the StorageEngine
   * is disposed, not when an individual tenant logs out.
   */
  public destroy(): Promise<void> {
    if (this.destructionPromise) {
      return this.destructionPromise;
    }

    this.destroying = true;

    const operation = this.destroyProviders();

    const trackedOperation = operation.finally(() => {
      if (this.destructionPromise === trackedOperation) {
        this.destructionPromise = null;
      }

      this.destroying = false;
    });

    this.destructionPromise = trackedOperation;

    return trackedOperation;
  }

  private async destroyProviders(): Promise<void> {
    // Wait for an active initialization operation to finish.
    // Initialization performs its own rollback on failure.
    if (this.initializationPromise) {
      try {
        await this.initializationPromise;
      } catch {
        // Any providers left behind remain tracked
        // and will be cleaned up below.
      }
    }

    const names = Array.from(
      this.managedProviderNames,
    ).reverse();

    const errors: unknown[] = [];

    for (const name of names) {
      try {
        await this.registry.remove(name);
        this.managedProviderNames.delete(name);
      } catch (error) {
        errors.push(error);
      }
    }

    this.initialized = false;

    if (errors.length > 0) {
      throw new AggregateError(
        errors,
        'One or more managed providers could not be destroyed.',
      );
    }
  }
}
