
import type {
  ProviderOptions,
  StorageKey,
  StorageMetadata,
  StorageNamespace,
  StorageValue,
} from '../types';

/**
 * Storage Provider Contract.
 *
 * Defines the common operations supported by all storage providers.
 *
 * Responsibilities:
 * - Provider initialization and destruction.
 * - Store and retrieve values.
 * - Update and delete values.
 * - Check key existence.
 * - Clear namespace-specific data.
 * - Retrieve stored keys and metadata.
 *
 * Multi-tenancy:
 * - Providers do not maintain a current tenant.
 * - StorageKey contains the fully qualified namespace and logical key.
 * - Multiple tenant contexts can use the same provider instance.
 */
export interface IStorageProvider {
  /**
   * Unique provider instance name.
   */
  readonly name: string;

  /**
   * Initialize the provider.
   */
  initialize(options?: ProviderOptions): Promise<void>;

  /**
   * Store a value.
   *
   * @param key Fully qualified storage key.
   * @param value Value to store.
   */
  set<T extends StorageValue>(
    key: StorageKey,
    value: T,
  ): Promise<void>;

  /**
   * Retrieve a value.
   *
   * @param key Fully qualified storage key.
   */
  get<T extends StorageValue>(
    key: StorageKey,
  ): Promise<T | null>;

  /**
   * Update an existing object value.
   *
   * @param key Fully qualified storage key.
   * @param value Partial object to merge.
   */
  update<T extends StorageValue>(
    key: StorageKey,
    value: Partial<T>,
  ): Promise<void>;

  /**
   * Check whether a key exists.
   */
  has(key: StorageKey): Promise<boolean>;

  /**
   * Delete a value.
   */
  delete(key: StorageKey): Promise<void>;

  /**
   * Clear all values belonging to a namespace.
   *
   * Must not affect other tenant namespaces.
   */
  clear(namespace: StorageNamespace): Promise<void>;

  /**
   * Retrieve stored keys.
   *
   * When namespace is supplied, return only its keys.
   * Returned keys are fully qualified.
   */
  keys(namespace?: StorageNamespace): Promise<StorageKey[]>;

  /**
   * Retrieve metadata for a key.
   */
  getMetadata(
    key: StorageKey,
  ): Promise<StorageMetadata | null>;

  /**
   * Destroy provider resources.
   *
   * Must not delete persistent application data.
   */
  destroy(): Promise<void>;
}
