
import type {
  IStorageProvider,
  ProviderOptions,
  StorageKey,
  StorageValue,
  StorageMetadata,
  StorageNamespace,
} from '../foundation';

/**
 * Abstract base class for all storage providers.
 *
 * Responsibilities:
 * - Provider identity
 * - Initialization lifecycle
 * - Destruction lifecycle
 * - Operation lifecycle protection
 * - Shared update implementation
 *
 * Concrete providers implement actual storage operations.
 *
 * Tenant identity is intentionally not maintained here.
 */
export abstract class BaseStorageProvider
  implements IStorageProvider
{
  /**
   * Unique provider instance name.
   */
  public readonly name: string;

  /**
   * Original provider configuration.
   */
  protected readonly providerOptions: ProviderOptions;

  /**
   * Provider initialization state.
   */
  private initialized = false;

  /**
   * Prevents concurrent initialization.
   */
  private initializationPromise: Promise<void> | null = null;

  /**
   * Prevents concurrent destruction.
   */
  private destructionPromise: Promise<void> | null = null;

  /**
   * Prevents operations during destruction.
   */
  private destroying = false;

  constructor(options: ProviderOptions) {
    this.name = options.name;
    this.providerOptions = options;
  }

  /**
   * Returns whether the provider is initialized.
   */
  public get isInitialized(): boolean {
    return this.initialized;
  }

  /**
   * Initialize the provider.
   */
  public initialize(
    options?: ProviderOptions,
  ): Promise<void> {
    if (this.destroying || this.destructionPromise) {
      return Promise.reject(
        new Error(
          `Provider "${this.name}" is being destroyed.`,
        ),
      );
    }

    if (this.initialized) {
      return Promise.resolve();
    }

    if (this.initializationPromise) {
      return this.initializationPromise;
    }

    const resolvedOptions = options ?? this.providerOptions;

    if (resolvedOptions.name !== this.name) {
      return Promise.reject(
        new Error(
          'Provider name cannot change after construction.',
        ),
      );
    }

    const operation = this.onInitialize(resolvedOptions)
      .then(() => {
        this.initialized = true;
      })
      .finally(() => {
        if (this.initializationPromise === operation) {
          this.initializationPromise = null;
        }
      });

    this.initializationPromise = operation;

    return operation;
  }

  /**
   * Store a value.
   */
  public async set<T extends StorageValue>(
    key: StorageKey,
    value: T,
  ): Promise<void> {
    this.ensureInitialized();

    await this.onSet(key, value);
  }

  /**
   * Retrieve a value.
   */
  public async get<T extends StorageValue>(
    key: StorageKey,
  ): Promise<T | null> {
    this.ensureInitialized();

    return this.onGet<T>(key);
  }

  /**
   * Update an existing object value.
   *
   * Performs a shallow merge.
   */
  public async update<T extends StorageValue>(
    key: StorageKey,
    value: Partial<T>,
  ): Promise<void> {
    this.ensureInitialized();

    const exists = await this.onHas(key);

    if (!exists) {
      return;
    }

    const current = await this.onGet<T>(key);

    if (
      current === null ||
      typeof current !== 'object' ||
      Array.isArray(current) ||
      current instanceof Date
    ) {
      throw new Error(
        `Cannot update non-object value for key "${key}".`,
      );
    }

    const updated = {
      ...current,
      ...value,
    } as T;

    await this.onSet(key, updated);
  }

  /**
   * Check whether a key exists.
   */
  public async has(
    key: StorageKey,
  ): Promise<boolean> {
    this.ensureInitialized();

    return this.onHas(key);
  }

  /**
   * Delete a value.
   */
  public async delete(
    key: StorageKey,
  ): Promise<void> {
    this.ensureInitialized();

    await this.onDelete(key);
  }

  /**
   * Clear all values belonging to a namespace.
   */
  public async clear(
    namespace: StorageNamespace,
  ): Promise<void> {
    this.ensureInitialized();

    await this.onClear(namespace);
  }

  /**
   * Retrieve keys.
   *
   * If namespace is supplied, return only its keys.
   */
  public async keys(
    namespace?: StorageNamespace,
  ): Promise<StorageKey[]> {
    this.ensureInitialized();

    return this.onKeys(namespace);
  }

  /**
   * Retrieve metadata for a key.
   */
  public async getMetadata(
    key: StorageKey,
  ): Promise<StorageMetadata | null> {
    this.ensureInitialized();

    return this.onGetMetadata(key);
  }

  /**
   * Destroy the provider.
   *
   * Concurrent destroy calls share the same promise.
   */
  public destroy(): Promise<void> {
    if (this.destructionPromise) {
      return this.destructionPromise;
    }

    this.destroying = true;

    // const operation = this.destroyInternal();
    const operation = Promise.resolve().then(
      () => this.destroyInternal(),
    );

    this.destructionPromise = operation;

    return operation;
  }

  /**
   * Internal destruction lifecycle.
   */
  private async destroyInternal(): Promise<void> {
    try {
      // Wait for ongoing initialization.
      if (this.initializationPromise) {
        await this.initializationPromise;
      }

      if (!this.initialized) {
        return;
      }

      await this.onDestroy();
    } finally {
      this.initialized = false;
      this.destroying = false;
      this.destructionPromise = null;
    }
  }

  /**
   * Ensure provider is initialized before operations.
   */
  protected ensureInitialized(): void {
    if (!this.initialized || this.destroying) {
      throw new Error(
        `Provider "${this.name}" is not available. Initialize it first.`,
      );
    }
  }

  // --------------------------------------------------
  // Abstract lifecycle methods
  // --------------------------------------------------

  /**
   * Adapter-specific initialization.
   */
  protected abstract onInitialize(
    options: ProviderOptions,
  ): Promise<void>;

  /**
   * Adapter-specific cleanup.
   */
  protected abstract onDestroy(): Promise<void>;

  // --------------------------------------------------
  // Abstract storage operations
  // --------------------------------------------------

  protected abstract onSet<T extends StorageValue>( key: StorageKey, value: T, ): Promise<void>;

  protected abstract onGet<T extends StorageValue>( key: StorageKey, ): Promise<T | null>;

  protected abstract onHas( key: StorageKey ): Promise<boolean>;

  protected abstract onDelete( key: StorageKey, ): Promise<void>;

  protected abstract onClear( namespace: StorageNamespace ): Promise<void>;

  protected abstract onKeys( namespace?: StorageNamespace, ): Promise<StorageKey[]>;

  protected abstract onGetMetadata( key: StorageKey, ): Promise<StorageMetadata | null>;

}
