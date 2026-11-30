
import type {
  IStorageProvider,
  ProviderOptions,
} from '../foundation';

// ============================================================
// 1. REGISTRY CLEANUP ERROR
// ============================================================

export class ProviderRegistryClearError extends Error {
  public readonly errors: readonly unknown[];

  constructor(errors: readonly unknown[]) {
    super(
      `Failed to destroy ${errors.length} registered provider(s).`,
    );

    this.name = 'ProviderRegistryClearError';
    this.errors = errors;
  }
}

// ============================================================
// 2. PROVIDER REGISTRY
// ============================================================

export class ProviderRegistry {
  private readonly providers = new Map<
    string,
    IStorageProvider
  >();

  private readonly initializedProviders = new Set<string>();

  private readonly initializationPromises = new Map<
    string,
    Promise<void>
  >();

  private readonly removalPromises = new Map<
    string,
    Promise<void>
  >();

  private clearing = false;

  private clearPromise: Promise<void> | null = null;

  // ==========================================================
  // 3. REGISTER PROVIDER
  // ==========================================================

  public register(provider: IStorageProvider): void {
    if (this.clearing) {
      throw new Error(
        'Cannot register a provider while the registry is being cleared.',
      );
    }

    if (!provider || typeof provider.name !== 'string') {
      throw new Error('Invalid storage provider.');
    }

    const name = provider.name;

    this.validateName(name);

    if (this.providers.has(name)) {
      throw new Error(
        `Provider "${name}" is already registered.`,
      );
    }

    if (this.removalPromises.has(name)) {
      throw new Error(
        `Provider "${name}" is currently being removed.`,
      );
    }

    this.providers.set(name, provider);
  }

  // ==========================================================
  // 4. INITIALIZE PROVIDER
  // ==========================================================

  public async initialize(
    name: string,
    options?: ProviderOptions,
  ): Promise<void> {
    this.validateName(name);

    if (this.clearing) {
      throw new Error(
        'Cannot initialize a provider while the registry is being cleared.',
      );
    }

    if (this.removalPromises.has(name)) {
      throw new Error(
        `Cannot initialize provider "${name}" while it is being removed.`,
      );
    }

    const provider = this.getOrThrow(name);

    if (options && options.name !== name) {
      throw new Error(
        `Provider options name "${options.name}" does not match registered provider "${name}".`,
      );
    }

    if (this.initializedProviders.has(name)) {
      return;
    }

    const existingInitialization =
      this.initializationPromises.get(name);

    if (existingInitialization) {
      return existingInitialization;
    }

    const initialization = Promise.resolve().then(async () => {
      await provider.initialize(options);

      this.initializedProviders.add(name);
    });

    this.initializationPromises.set(name, initialization);

    try {
      await initialization;
    } finally {
      if (
        this.initializationPromises.get(name) ===
        initialization
      ) {
        this.initializationPromises.delete(name);
      }
    }
  }

  // ==========================================================
  // 5. GET PROVIDER
  // ==========================================================

  public get(
    name: string,
  ): IStorageProvider | undefined {
    return this.providers.get(name);
  }

  public getOrThrow(name: string): IStorageProvider {
    const provider = this.get(name);

    if (!provider) {
      throw new Error(
        `Provider "${name}" is not registered.`,
      );
    }

    return provider;
  }

  // ==========================================================
  // 6. CHECK PROVIDER
  // ==========================================================

  public has(name: string): boolean {
    return this.providers.has(name);
  }

  public isInitialized(name: string): boolean {
    return this.initializedProviders.has(name);
  }

  // ==========================================================
  // 7. REMOVE PROVIDER
  // ==========================================================

  public async remove(name: string): Promise<void> {
    this.validateName(name);

    const existingRemoval =
      this.removalPromises.get(name);

    if (existingRemoval) {
      return existingRemoval;
    }

    const provider = this.providers.get(name);

    if (!provider) {
      return;
    }

    const removal = this.removeInternal(name, provider);

    this.removalPromises.set(name, removal);

    try {
      await removal;
    } finally {
      if (this.removalPromises.get(name) === removal) {
        this.removalPromises.delete(name);
      }
    }
  }

  // ==========================================================
  // 8. INTERNAL PROVIDER REMOVAL
  // ==========================================================

  private async removeInternal(
    name: string,
    provider: IStorageProvider,
  ): Promise<void> {
    const pendingInitialization =
      this.initializationPromises.get(name);

    if (pendingInitialization) {
      try {
        await pendingInitialization;
      } catch {
        // Initialization failed.
        // Still attempt provider cleanup.
      }
    }

    // Keep the provider registered if destruction fails.
    // This allows cleanup to be retried.

    await provider.destroy();

    this.providers.delete(name);
    this.initializedProviders.delete(name);
    this.initializationPromises.delete(name);
  }

  // ==========================================================
  // 9. LIST PROVIDERS
  // ==========================================================

  public list(): string[] {
    return Array.from(this.providers.keys());
  }

  public getAll(): IStorageProvider[] {
    return Array.from(this.providers.values());
  }

  // ==========================================================
  // 10. CLEAR REGISTRY
  // ==========================================================

  public clear(): Promise<void> {
    if (this.clearPromise) {
      return this.clearPromise;
    }

    this.clearing = true;

    const operation = this.clearProviders();

    const trackedOperation = operation.finally(() => {
      if (this.clearPromise === trackedOperation) {
        this.clearPromise = null;
      }

      this.clearing = false;
    });

    this.clearPromise = trackedOperation;

    return trackedOperation;
  }

  // ==========================================================
  // 11. INTERNAL REGISTRY CLEANUP
  // ==========================================================

  private async clearProviders(): Promise<void> {
    const names = this.list().reverse();

    const errors: unknown[] = [];

    for (const name of names) {
      try {
        await this.remove(name);
      } catch (error) {
        errors.push(error);
      }
    }

    if (errors.length > 0) {
      throw new ProviderRegistryClearError(errors);
    }
  }

  // ==========================================================
  // 12. PROVIDER NAME VALIDATION
  // ==========================================================

  private validateName(name: string): void {
    if (
      typeof name !== 'string' ||
      !name.trim() ||
      name.trim() !== name
    ) {
      throw new Error(
        'Provider name must be a non-empty string without surrounding whitespace.',
      );
    }
  }
}
