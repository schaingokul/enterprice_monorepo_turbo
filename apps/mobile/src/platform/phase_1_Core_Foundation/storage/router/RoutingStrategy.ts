
import type { StorageRequest } from '../foundation/types';
import type { StorageContext } from '../core/StorageContext';

/**
 * Defines the contract for storage provider selection.
 */
export interface RoutingStrategy {
  resolve(request: StorageRequest): string;
}

/**
 * Configuration for a context-to-provider route.
 */
export interface StorageProviderRoute {
  readonly context: Pick<StorageContext, 'getNamespace'>;
  readonly provider: string;
}

/**
 * Default Routing Strategy
 *
 * Responsibilities:
 * - Match storage requests using their namespace.
 * - Select the configured provider ID.
 * - Prevent duplicate namespace routes.
 * - Reject requests without a matching route.
 *
 * Does not:
 * - Create providers.
 * - Initialize providers.
 * - Resolve provider instances.
 */
export class DefaultRoutingStrategy implements RoutingStrategy {
  private readonly routes: Map<string, string>;

  constructor(routes: readonly StorageProviderRoute[]) {
    if (!Array.isArray(routes) || routes.length === 0) {
      throw new Error(
        'DefaultRoutingStrategy: At least one provider route is required.',
      );
    }

    // Store namespace-to-provider mappings.
    this.routes = new Map<string, string>();

    for (const route of routes) {
      if (!route || !route.context) {
        throw new Error(
          'DefaultRoutingStrategy: Invalid route context.',
        );
      }

      const namespace = route.context.getNamespace();

      if (
        typeof namespace !== 'string' ||
        namespace.trim().length === 0 ||
        namespace.trim() !== namespace
      ) {
        throw new Error(
          'DefaultRoutingStrategy: Invalid context namespace.',
        );
      }

      if (
        typeof route.provider !== 'string' ||
        route.provider.trim().length === 0 ||
        route.provider.trim() !== route.provider
      ) {
        throw new Error(
          `DefaultRoutingStrategy: Invalid provider ID for namespace "${namespace}".`,
        );
      }

      if (this.routes.has(namespace)) {
        throw new Error(
          `DefaultRoutingStrategy: Duplicate namespace route "${namespace}".`,
        );
      }

      this.routes.set(namespace, route.provider);
    }
  }

  /**
   * Resolve the provider ID using the request namespace.
   */
  public resolve(request: StorageRequest): string {
    if (!request) {
      throw new Error(
        'DefaultRoutingStrategy: Storage request is required.',
      );
    }

    const namespace = request.namespace;

    const providerId = this.routes.get(namespace);

    if (!providerId) {
      throw new Error(
        `DefaultRoutingStrategy: No provider route configured for namespace "${namespace}".`,
      );
    }

    return providerId;
  }

  /**
   * Check whether a namespace has a configured route.
   */
  public hasRoute(namespace: string): boolean {
    return this.routes.has(namespace);
  }

  /**
   * Retrieve the configured provider ID.
   */
  public getProviderId(namespace: string): string | undefined {
    return this.routes.get(namespace);
  }

  /**
   * Get all configured namespace routes.
   */
  public getRoutes(): ReadonlyMap<string, string> {
    return this.routes;
  }
}
