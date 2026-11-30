
import type {
  IStorageProvider,
  StorageKey,
  StorageNamespace,
  StorageValue,
} from '../foundation';

import type { StorageRequest , KeyStorageOperation, NamespaceStorageOperation,} from '../foundation/types';

import { StorageKeyBuilder } from '../core/StorageKeyBuilder';

import type { RoutingStrategy } from './RoutingStrategy';
import type { ProviderResolver } from './ProviderResolver';


/**
 * Common storage route properties.
 */
interface BaseStorageRoute {
  readonly providerId: string;
  readonly provider: IStorageProvider;
}

/**
 * Route for key-level operations.
 */
export interface KeyStorageRoute extends BaseStorageRoute {
  readonly key: StorageKey;
}

/**
 * Route for namespace-level operations.
 */
export interface NamespaceStorageRoute extends BaseStorageRoute {
  readonly key?: never;
}

/**
 * Storage route result.
 */
export type StorageRoute =
  | KeyStorageRoute
  | NamespaceStorageRoute;

/**
 * Storage Router.
 *
 * Responsibilities:
 * - Select the appropriate storage provider.
 * - Validate tenant namespace and qualified key consistency.
 * - Resolve the initialized provider instance.
 * - Support key-level and namespace-level operations.
 *
 * Multi-tenancy:
 * - Does not maintain a current tenant.
 * - Does not modify an already-qualified storage key.
 * - Ensures a request cannot use another tenant's namespace.
 */
export class StorageRouter {
  constructor(
    private readonly strategy: RoutingStrategy,
    private readonly providerResolver: ProviderResolver,
  ) {}

  /**
   * Route key-level storage operations.
   */
  public route<T extends StorageValue>(
    request: StorageRequest<T> & {
      readonly operation: KeyStorageOperation;
      readonly key: StorageKey;
    },
  ): KeyStorageRoute;

  /**
   * Route namespace-level storage operations.
   */
  public route<T extends StorageValue>(
    request: StorageRequest<T> & {
      readonly operation: NamespaceStorageOperation;
    },
  ): NamespaceStorageRoute;

  /**
   * Route a storage request to the appropriate provider.
   */
  public route(request: StorageRequest): StorageRoute {
    if (!request) {
      throw new Error( 'StorageRouter: Storage request is required.' );
    }

    this.validateNamespace(request.namespace);

    /**
     * Validate the fully qualified key only
     * for key-level operations.
     */
    if ('key' in request) {
      if (!StorageKeyBuilder.validate(request.key)) {
        throw new Error(
          'StorageRouter: Invalid fully qualified storage key.',
        );
      }

      /**
       * Extract namespace and logical key.
       */
      const parsedKey = StorageKeyBuilder.parse(request.key);

      /**
       * Ensure request namespace matches key namespace.
       */
      if (parsedKey.namespace !== request.namespace) {
        throw new Error(
          `StorageRouter: Namespace mismatch. ` +
          `Request namespace "${request.namespace}" does not match ` +
          `key namespace "${parsedKey.namespace}".`,
        );
      }
    }

    /**
     * Resolve provider using routing strategy.
     */
    const providerId = this.strategy.resolve(request);

    if (
      typeof providerId !== 'string' ||
      providerId.trim().length === 0 ||
      providerId.trim() !== providerId
    ) {
      throw new Error( 'StorageRouter: Routing strategy returned an invalid provider ID.', );
    }

    /**
     * Resolve initialized provider instance.
     */
    const provider = this.providerResolver.resolve(providerId);

    /**
     * Return the appropriate route result.
     */
    if ('key' in request) {
      return {
        providerId,
        provider,
        key: request.key,
      };
    }

    /**
     * Return the original fully qualified key.
     *
     * Do not add the namespace again.
     */
    return {
      providerId,
      provider,
    };
  }

  /**
   * Validate the request namespace.
   */
  private validateNamespace(
    namespace: StorageNamespace,
  ): void {
    if (
      typeof namespace !== 'string' ||
      namespace.trim().length === 0 ||
      namespace.trim() !== namespace
    ) {
      throw new Error(
        'StorageRouter: A valid request namespace is required.',
      );
    }
  }
}
