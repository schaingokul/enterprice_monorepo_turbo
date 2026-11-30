/**
 * Effect Adapter Registry
 *
 * Stores and manages registered EffectAdapters together
 * with their compatibility metadata.
 *
 * Examples:
 * - ReduxSagaEffectAdapter + Redux Saga v1 metadata
 * - ReduxSagaEffectAdapter + Redux Saga v2 metadata
 * - Future RxJS Effect Adapter
 * - Future custom Effect Adapters
 *
 * Version compatibility and adapter selection are handled
 * separately by VersionResolver and CompatibilityChecker.
 */

import { EffectAdapter } from '../contracts/EffectAdapter';

import {
  AdapterMetadata,
} from '../version/AdapterMetadata';

export interface RegisteredEffectAdapter {
  readonly adapter: EffectAdapter;
  readonly metadata: AdapterMetadata;
}

export class EffectAdapterRegistry {
  private readonly adapters =
    new Map<
      string,
      RegisteredEffectAdapter
    >();

  /**
   * Register an effect adapter with metadata.
   */
  register(
    adapter: EffectAdapter,
    metadata: AdapterMetadata,
  ): void {
    this.validateAdapter(adapter);
    this.validateMetadata(metadata);

    if (
      metadata.type !== 'effect'
    ) {
      throw new Error(
        `[EffectAdapterRegistry] Metadata type must be "effect".`,
      );
    }

    if (
      metadata.id !== adapter.name
    ) {
      throw new Error(
        `[EffectAdapterRegistry] Metadata id "${metadata.id}" must match adapter name "${adapter.name}".`,
      );
    }

    if (
      this.adapters.has(adapter.name)
    ) {
      throw new Error(
        `[EffectAdapterRegistry] Adapter "${adapter.name}" is already registered.`,
      );
    }

    this.adapters.set(
      adapter.name,
      {
        adapter,
        metadata,
      },
    );
  }

  /**
   * Check whether an adapter is registered.
   */
  has(
    adapterName: string,
  ): boolean {
    return this.adapters.has(
      adapterName,
    );
  }

  /**
   * Get a registered adapter.
   */
  get(
    adapterName: string,
  ): EffectAdapter | undefined {
    return this.adapters.get(
      adapterName,
    )?.adapter;
  }

  /**
   * Get adapter registration including metadata.
   */
  getRegistration(
    adapterName: string,
  ): RegisteredEffectAdapter | undefined {
    return this.adapters.get(
      adapterName,
    );
  }

  /**
   * Get a required adapter.
   */
  getRequired(
    adapterName: string,
  ): EffectAdapter {
    const registration =
      this.adapters.get(
        adapterName,
      );

    if (!registration) {
      throw new Error(
        `[EffectAdapterRegistry] Adapter "${adapterName}" is not registered.`,
      );
    }

    return registration.adapter;
  }

  /**
   * Get required adapter registration.
   */
  getRequiredRegistration(
    adapterName: string,
  ): RegisteredEffectAdapter {
    const registration =
      this.adapters.get(
        adapterName,
      );

    if (!registration) {
      throw new Error(
        `[EffectAdapterRegistry] Adapter "${adapterName}" is not registered.`,
      );
    }

    return registration;
  }

  /**
   * Get all registered adapters.
   *
   * This keeps the existing API convenient for
   * engine initialization and disposal.
   */
  getAll(): EffectAdapter[] {
    return Array.from(
      this.adapters.values(),
      registration =>
        registration.adapter,
    );
  }

  /**
   * Get all registrations including metadata.
   *
   * VersionResolver will use this method.
   */
  getAllRegistrations(): RegisteredEffectAdapter[] {
    return Array.from(
      this.adapters.values(),
    );
  }

  /**
   * Get all adapter metadata.
   */
  getAllMetadata(): AdapterMetadata[] {
    return Array.from(
      this.adapters.values(),
      registration =>
        registration.metadata,
    );
  }

  /**
   * Get the number of registered adapters.
   */
  get size(): number {
    return this.adapters.size;
  }

  /**
   * Remove an adapter.
   */
  remove(
    adapterName: string,
  ): boolean {
    return this.adapters.delete(
      adapterName,
    );
  }

  /**
   * Clear all adapters.
   */
  clear(): void {
    this.adapters.clear();
  }

  /**
   * Validate an effect adapter before registration.
   */
  private validateAdapter(
    adapter: EffectAdapter,
  ): void {
    if (!adapter) {
      throw new Error(
        '[EffectAdapterRegistry] Adapter is required.',
      );
    }

    if (
      !adapter.name ||
      typeof adapter.name !== 'string'
    ) {
      throw new Error(
        '[EffectAdapterRegistry] Adapter name must be a non-empty string.',
      );
    }

    if (
      typeof adapter.initialize !==
      'function'
    ) {
      throw new Error(
        `[EffectAdapterRegistry] Adapter "${adapter.name}" must implement initialize().`,
      );
    }

    if (
      typeof adapter.dispose !==
      'function'
    ) {
      throw new Error(
        `[EffectAdapterRegistry] Adapter "${adapter.name}" must implement dispose().`,
      );
    }

    if (
      typeof adapter.isInitialized !==
      'function'
    ) {
      throw new Error(
        `[EffectAdapterRegistry] Adapter "${adapter.name}" must implement isInitialized().`,
      );
    }

    if (
      typeof adapter.supports !==
      'function'
    ) {
      throw new Error(
        `[EffectAdapterRegistry] Adapter "${adapter.name}" must implement supports().`,
      );
    }

    if (
      typeof adapter.execute !==
      'function'
    ) {
      throw new Error(
        `[EffectAdapterRegistry] Adapter "${adapter.name}" must implement execute().`,
      );
    }
  }

  /**
   * Validate adapter metadata.
   */
  private validateMetadata(
    metadata: AdapterMetadata,
  ): void {
    if (!metadata) {
      throw new Error(
        '[EffectAdapterRegistry] Adapter metadata is required.',
      );
    }

    if (
      !metadata.id ||
      typeof metadata.id !== 'string'
    ) {
      throw new Error(
        '[EffectAdapterRegistry] Metadata id must be a non-empty string.',
      );
    }

    if (
      !metadata.name ||
      typeof metadata.name !== 'string'
    ) {
      throw new Error(
        '[EffectAdapterRegistry] Metadata name must be a non-empty string.',
      );
    }

    if (
      !metadata.provider ||
      typeof metadata.provider !== 'string'
    ) {
      throw new Error(
        '[EffectAdapterRegistry] Metadata provider must be a non-empty string.',
      );
    }

    if (
      !metadata.adapterVersion ||
      typeof metadata.adapterVersion !== 'string'
    ) {
      throw new Error(
        '[EffectAdapterRegistry] Metadata adapterVersion must be a non-empty string.',
      );
    }

    if (
      !Array.isArray(
        metadata.supportedVersions,
      ) ||
      metadata.supportedVersions.length === 0
    ) {
      throw new Error(
        '[EffectAdapterRegistry] Metadata supportedVersions must contain at least one version range.',
      );
    }
  }
}