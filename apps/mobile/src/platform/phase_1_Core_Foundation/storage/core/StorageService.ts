
import type {
  StorageValue,
  StorageGetResult,
  StorageResult,
} from '../foundation';

import { StorageManager } from './StorageManager';

/**
 * Storage Service.
 *
 * Application-facing API for storage operations.
 *
 * Each StorageService instance is bound to one
 * context-specific StorageManager.
 *
 * Multi-tenancy:
 * - One service belongs to one tenant context.
 * - Multiple services can share the same provider
 *   through different StorageManager instances.
 * - Tenant namespace resolution is handled by StorageManager.
 */
export class StorageService {
  private readonly manager: StorageManager;

  constructor(manager: StorageManager) {
    this.manager = manager;
  }

  /**
   * Store a value.
   */
  public async set<T extends StorageValue>(
    key: string,
    value: T,
  ): Promise<StorageResult<void>> {
    return this.manager.set(key, value);
  }

  /**
   * Retrieve a value.
   */
  public async get<T extends StorageValue>(
    key: string,
  ): Promise<StorageGetResult<T>> {
    return this.manager.get<T>(key);
  }

  /**
   * Update an existing value.
   */
  public async update<T extends StorageValue>(
    key: string,
    value: Partial<T>,
  ): Promise<StorageResult<void>> {
    return this.manager.update(key, value);
  }

  /**
   * Check whether a value exists.
   */
  public async has(key: string): Promise<boolean> {
    return this.manager.has(key);
  }

  /**
   * Delete a value.
   */
  public async delete(
    key: string,
  ): Promise<StorageResult<void>> {
    return this.manager.delete(key);
  }

  /**
   * Alias for delete.
   */
  public async remove(
    key: string,
  ): Promise<StorageResult<void>> {
    return this.manager.delete(key);
  }

  /**
   * Clear all data belonging to this service's tenant.
   */
  public async clear(): Promise<StorageResult<void>> {
    return this.manager.clear();
  }
}
