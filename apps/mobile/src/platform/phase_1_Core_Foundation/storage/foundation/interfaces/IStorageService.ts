import type {
  StorageKey,
  StorageValue,
  StorageResult,
} from '../types';

/**
 * Public storage service contract.
 *
 * Responsibilities:
 * - Expose application-facing storage operations.
 * - Return consistent StorageResult responses.
 * - Hide provider implementation details.
 */
export interface IStorageService {
  /**
   * Store or overwrite a value.
   */
  set<T extends StorageValue>(
    key: string,
    value: T,
  ): Promise<StorageResult<void>>;

  /**
   * Retrieve a stored value.
   */
  get<T extends StorageValue>(
    key: string,
  ): Promise<StorageResult<T | undefined>>;

  /**
   * Update an existing value.
   */
  update<T extends StorageValue>(
    key: string,
    value: Partial<T>,
  ): Promise<StorageResult<void>>;

  /**
   * Check whether a key exists.
   */
  has(key: string): Promise<StorageResult<boolean>>;

  /**
   * Delete a specific value.
   */
  delete(key: string): Promise<StorageResult<void>>;

  /**
   * Remove a value.
   *
   * Alias for delete().
   */
  remove(key: string): Promise<StorageResult<void>>;

  /**
   * Clear the current storage namespace.
   */
  clear(): Promise<StorageResult<void>>;

  /**
   * Retrieve keys from the current namespace.
   */
  keys(): Promise<StorageResult<StorageKey[]>>;
}