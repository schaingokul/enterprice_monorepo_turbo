
import {
  EventDispatcher,
  DateUtil,
  type IStorageProvider,
  type StorageValue,
  type StorageGetResult,
  type StorageResult,
  type StorageNamespace,
  type StorageKey,
} from '../foundation';

import type { StorageContext } from './StorageContext';
import { StorageKeyBuilder } from './StorageKeyBuilder';

import type { StorageRouter } from '../router/StorageRouter';
import type { StorageRequest , KeyStorageOperation , NamespaceStorageOperation } from '../foundation/types';

import type { StorageErrorEvent } from '../foundation/events/StorageEvents';

/**
 * Storage Manager.
 *
 * Each instance belongs to one StorageContext.
 *
 * Multiple StorageManager instances can share
 * the same underlying provider.
 *
 * Multi-tenancy:
 * - Context owns tenant namespace.
 * - StorageKeyBuilder creates fully qualified keys.
 * - StorageRouter resolves the provider.
 * - Provider stores fully qualified keys.
 */
export class StorageManager {
  // private readonly provider: IStorageProvider;

  private readonly context: StorageContext;

  private readonly events: EventDispatcher;

  private readonly router: StorageRouter;

  constructor(
    // provider: IStorageProvider,
    context: StorageContext,
    router: StorageRouter,
    events: EventDispatcher,
    
  ) {
    // this.provider = provider;
    this.context = context;
    this.router = router;
    this.events = events ;
    // this.events = events ?? new EventDispatcher();
  }

  /**
   * Get tenant namespace.
   */
  private getNamespace(): StorageNamespace {
    return this.context.getNamespace();
  }

  /**
   * Build a fully qualified tenant storage key.
   */
  private buildKey(key: string): StorageKey {
    return StorageKeyBuilder.build(
      this.getNamespace(),
      key,
    );
  }

  /**
   * Resolve provider and key.
   *
   * When router is configured, routing strategy
   * selects the provider.
   */
  // private resolveRequest(
  //   operation: StorageRequest['operation'],
  //   key: StorageKey,

  // ): {
  //   provider: IStorageProvider;
  //   key: StorageKey;
  // } {
  //   if (!this.router) {
  //     return {
  //       provider: this.provider,
  //       key,
  //     };
  //   }

  //   const request: StorageRequest = {
  //     operation,
  //     namespace: this.getNamespace(),
  //     key,
  
  //   };

  //   const route = this.router.route(request);

  //   return {
  //     provider: route.provider,
  //     key: route.key,
  //   };
  // }

    private resolveRequest(
    operation: KeyStorageOperation,
    key: StorageKey,
  ) {
    const request: StorageRequest = {
      operation,
      namespace: this.getNamespace(),
      key,
    };

    return this.router.route(request);
  }

  /**
   * Publish storage operation errors.
   */
  private dispatchOperationError(
    operation: StorageErrorEvent['operation'],
    error: unknown,
    key?: StorageKey,
  ): void {
    const normalizedError =
      error instanceof Error
        ? error
        : new Error(String(error));

    this.events.dispatchError({
      operation,
      key,
      namespace: this.getNamespace(),
      error: normalizedError,
      timestamp: DateUtil.now(),
    });
  }

    /**
   * Resolve provider for namespace-level operations.
   */
  private resolveNamespaceRequest(
    operation: NamespaceStorageOperation,
  ) {
    const request: StorageRequest = {
      operation,
      namespace: this.getNamespace(),
    };

    return this.router.route(request);
  }
  
  /**
   * Retrieve a value.
   */
  public async get<T extends StorageValue>(
    key: string,
  ): Promise<StorageGetResult<T>> {
    const qualifiedKey = this.buildKey(key);
    try {

    const resolved = this.resolveRequest( 'get' , qualifiedKey, );

    const value = await resolved.provider.get<T>( resolved.key, );

    const found = value != null;

    this.events.dispatchGet({
      key: qualifiedKey,
      found,
      namespace: this.getNamespace(),
      timestamp: DateUtil.now(),
    });

    if (!found) {
      return {
        success: true,
        found: false,
      };
    }

    return {
      success: true,
      found: true,
      data: value,
    };
    } catch (error) {
      this.dispatchOperationError( 'get', error, qualifiedKey, );

      throw error;
    }
  }

  /**
   * Store a value.
   */
  public async set<T extends StorageValue>(
    key: string,
    value: T,
  ): Promise<StorageResult<void>> {
    const qualifiedKey = this.buildKey(key);
    try {
    const resolved = this.resolveRequest( 'set', qualifiedKey, );

    await resolved.provider.set( resolved.key, value);

    this.events.dispatchSet({
      key: qualifiedKey,
      namespace: this.getNamespace(),
      timestamp: DateUtil.now(),
    });

    return {
      success: true,
      data: undefined,
    };
    } catch (error) {
      this.dispatchOperationError(
        'set',
        error,
        qualifiedKey,
      );

      throw error;
    }
  }

  /**
   * Update an existing value.
   */
  public async update<T extends StorageValue>(
    key: string,
    value: Partial<T>,
  ): Promise<StorageResult<void>> {
    const qualifiedKey = this.buildKey(key);
try {
    const resolved = this.resolveRequest( 'update' , qualifiedKey );

    await resolved.provider.update( resolved.key, value, );

      this.events.dispatchUpdate({
        key: qualifiedKey,
        namespace: this.getNamespace(),
        timestamp: DateUtil.now(),
      });

    return {
      success: true,
      data: undefined,
    };
    } catch (error) {
      this.dispatchOperationError(
        'update',
        error,
        qualifiedKey,
      );

      throw error;
    }
  }

  /**
   * Check whether a value exists.
   */
  public async has(key: string): Promise<boolean> {
    const qualifiedKey = this.buildKey(key);
    try {

    const resolved = this.resolveRequest( 'has', qualifiedKey, );

    return resolved.provider.has(resolved.key);
    } catch (error) {
      this.dispatchOperationError(
        'has',
        error,
        qualifiedKey,
      );

      throw error;
    }
  }

  /**
   * Delete a value.
   */
  public async delete(
    key: string,
  ): Promise<StorageResult<void>> {
    const qualifiedKey = this.buildKey(key);
    try {
    const resolved = this.resolveRequest(
      'delete',
      qualifiedKey,
    );

    await resolved.provider.delete(
      resolved.key,
    );

    this.events.dispatchRemove({
      key: qualifiedKey,
      namespace: this.getNamespace(),
      timestamp: DateUtil.now(),
    });

    return {
      success: true,
      data: undefined,
    };
    } catch (error) {
      this.dispatchOperationError(
        'delete',
        error,
        qualifiedKey,
      );

      throw error;
    }
  }

  /**
   * Clear all data belonging to this tenant.
   */
  public async clear(): Promise<StorageResult<void>> {
    const namespace = this.getNamespace();
  try {
    const resolved = this.resolveNamespaceRequest('clear');

     await resolved.provider.clear(namespace);

    this.events.dispatchClear({
      namespace,
      timestamp: DateUtil.now(),
    });


    return {
      success: true,
      data: undefined,
    };
    } catch (error) {
      this.dispatchOperationError(
        'clear',
        error,
      );

      throw error;
    }
  }
}
