
import type { IStorageProvider } from '../foundation/interfaces/IStorageProvider';
import { ProviderRegistry } from '../registry/ProviderRegistry';

export class ProviderResolver {
  constructor(
    private readonly registry: ProviderRegistry,
  ) {}

  /**
   * Resolve an initialized provider by its registered ID.
   *
   * ProviderResolver does not create or initialize providers.
   * Provider lifecycle is managed by ProviderManager and ProviderRegistry.
   */
  public resolve(providerId: string): IStorageProvider {
    if (
      typeof providerId !== 'string' ||
      providerId.trim().length === 0
    ) {
      throw new Error(
        'A valid storage provider ID must be provided.',
      );
    }

    const provider = this.registry.get(providerId);

    if (!provider) {
      throw new Error(
        `Storage provider "${providerId}" is not registered.`,
      );
    }

    if (!this.registry.isInitialized(providerId)) {
      throw new Error(
        `Storage provider "${providerId}" is not initialized.`,
      );
    }

    return provider;
  }

  /**
   * Check whether a provider is registered and initialized.
   */
  public isAvailable(providerId: string): boolean {
    if (
      typeof providerId !== 'string' ||
      providerId.trim().length === 0
    ) {
      return false;
    }

    return (
      this.registry.has(providerId) &&
      this.registry.isInitialized(providerId)
    );
  }
}
