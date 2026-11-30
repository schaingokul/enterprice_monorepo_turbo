
import type { StorageRequest } from '../foundation/types/StorageRequest';
import type { RoutingStrategy } from './RoutingStrategy';

export interface DefaultRoutingStrategyOptions {
  /**
   * Provider used when a request does not specify
   * a provider or require secure storage.
   */
  readonly defaultProviderId: string;

  /**
   * Provider used for requests marked as secure.
   */
  readonly secureProviderId?: string;
}

export class DefaultRoutingStrategy implements RoutingStrategy {
  constructor(
    private readonly options: DefaultRoutingStrategyOptions,
  ) {
    this.validateOptions();
  }

  /**
   * Select the provider ID for a storage request.
   *
   * Priority:
   * 1. Explicit providerId
   * 2. Secure provider when secure is true
   * 3. Default provider
   */
  public resolve(request: StorageRequest): string {
    if (!request) {
      throw new Error(
        'A valid storage request must be provided for routing.',
      );
    }

    // 1. Explicit provider selection takes priority.
    if (request.providerId !== undefined) {
      return this.validateProviderId(
        request.providerId,
        'Request provider ID',
      );
    }

    // 2. Secure requests use the configured secure provider.
    if (request.secure === true) {
      if (!this.options.secureProviderId) {
        throw new Error(
          'Secure storage was requested, but no secure provider is configured.',
        );
      }

      return this.options.secureProviderId;
    }

    // 3. Fall back to the default provider.
    return this.options.defaultProviderId;
  }

  /**
   * Validate strategy configuration.
   */
  private validateOptions(): void {
    this.validateProviderId(
      this.options.defaultProviderId,
      'Default provider ID',
    );

    if (this.options.secureProviderId !== undefined) {
      this.validateProviderId(
        this.options.secureProviderId,
        'Secure provider ID',
      );
    }
  }

  /**
   * Validate a provider identifier.
   */
  private validateProviderId(
    providerId: string,
    label: string,
  ): string {
    if (
      typeof providerId !== 'string' ||
      providerId.trim().length === 0 ||
      providerId.trim() !== providerId
    ) {
      throw new Error(
        `${label} must be a non-empty string without surrounding whitespace.`,
      );
    }

    return providerId;
  }
}
