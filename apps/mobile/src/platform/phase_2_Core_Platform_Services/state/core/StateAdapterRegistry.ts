/**
 * State Adapter Registry
 *
 * Stores and manages registered StateAdapters
 * together with their compatibility metadata.
 *
 * The registry is responsible only for:
 * - Adapter registration
 * - Adapter lookup
 * - Adapter metadata lookup
 *
 * Version compatibility and adapter selection
 * are handled by VersionResolver.
 */

import { ReduxStateAdapter } from '../adapters/redux';
import {
  StateAdapter,
} from '../contracts/StateAdapter';

import {
  AdapterMetadata,
} from '../version/AdapterMetadata';

export interface RegisteredStateAdapter {
  readonly adapter: StateAdapter;
  readonly metadata: AdapterMetadata;
}

export class StateAdapterRegistry {
  static register(reduxAdapter: ReduxStateAdapter, reduxMetadata: AdapterMetadata) {
    throw new Error('Method not implemented.');
  }
  private readonly adapters =
    new Map<
      string,
      RegisteredStateAdapter
    >();

  /**
   * Register a state adapter.
   */
  register(
    adapter: StateAdapter,
    metadata: AdapterMetadata,
  ): void {
    this.validateAdapter(adapter);
    this.validateMetadata(metadata);

    if (
      this.adapters.has(
        adapter.name,
      )
    ) {
      throw new Error(
        `[StateAdapterRegistry] Adapter "${adapter.name}" is already registered.`,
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
   * Get an adapter.
   */
  get(
    adapterName: string,
  ): StateAdapter | undefined {
    return this.adapters.get(
      adapterName,
    )?.adapter;
  }

  /**
   * Get complete adapter registration.
   *
   * Includes adapter + metadata.
   */
  getRegistration(
    adapterName: string,
  ): RegisteredStateAdapter | undefined {
    return this.adapters.get(
      adapterName,
    );
  }

  /**
   * Get a required adapter.
   */
  getRequired(
    adapterName: string,
  ): StateAdapter {
    const adapter =
      this.get(adapterName);

    if (!adapter) {
      throw new Error(
        `[StateAdapterRegistry] Adapter "${adapterName}" is not registered.`,
      );
    }

    return adapter;
  }

  /**
   * Get a required registration.
   *
   * Includes adapter + metadata.
   */
  getRequiredRegistration(
    adapterName: string,
  ): RegisteredStateAdapter {
    const registration =
      this.getRegistration(
        adapterName,
      );

    if (!registration) {
      throw new Error(
        `[StateAdapterRegistry] Adapter "${adapterName}" is not registered.`,
      );
    }

    return registration;
  }

  /**
   * Get all registered adapters.
   *
   * Existing API is preserved.
   */
  getAll(): StateAdapter[] {
    return Array.from(
      this.adapters.values(),
      registration =>
        registration.adapter,
    );
  }

  /**
   * Get all adapter registrations.
   *
   * Used by VersionResolver.
   */
  getAllRegistrations(): RegisteredStateAdapter[] {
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
   * Validate an adapter before registration.
   */
  private validateAdapter(
    adapter: StateAdapter,
  ): void {
    if (!adapter) {
      throw new Error(
        '[StateAdapterRegistry] Adapter is required.',
      );
    }

    if (
      !adapter.name ||
      typeof adapter.name !==
        'string'
    ) {
      throw new Error(
        '[StateAdapterRegistry] Adapter name must be a non-empty string.',
      );
    }

    if (
      typeof adapter.initialize !==
      'function'
    ) {
      throw new Error(
        `[StateAdapterRegistry] Adapter "${adapter.name}" must implement initialize().`,
      );
    }

    if (
      typeof adapter.dispose !==
      'function'
    ) {
      throw new Error(
        `[StateAdapterRegistry] Adapter "${adapter.name}" must implement dispose().`,
      );
    }

    if (
      typeof adapter.supports !==
      'function'
    ) {
      throw new Error(
        `[StateAdapterRegistry] Adapter "${adapter.name}" must implement supports().`,
      );
    }

    if (
      typeof adapter.createStore !==
      'function'
    ) {
      throw new Error(
        `[StateAdapterRegistry] Adapter "${adapter.name}" must implement createStore().`,
      );
    }

    if (
      typeof adapter.dispatch !==
      'function'
    ) {
      throw new Error(
        `[StateAdapterRegistry] Adapter "${adapter.name}" must implement dispatch().`,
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
        '[StateAdapterRegistry] Adapter metadata is required.',
      );
    }

    if (
      !metadata.id ||
      typeof metadata.id !==
        'string'
    ) {
      throw new Error(
        '[StateAdapterRegistry] Adapter metadata id must be a non-empty string.',
      );
    }

    if (
      !metadata.name ||
      typeof metadata.name !==
        'string'
    ) {
      throw new Error(
        '[StateAdapterRegistry] Adapter metadata name must be a non-empty string.',
      );
    }

    if (
      metadata.type !==
      'state'
    ) {
      throw new Error(
        `[StateAdapterRegistry] Adapter "${metadata.id}" must have metadata type "state".`,
      );
    }

    if (
      !metadata.provider ||
      typeof metadata.provider !==
        'string'
    ) {
      throw new Error(
        '[StateAdapterRegistry] Adapter metadata provider must be a non-empty string.',
      );
    }

    if (
      !metadata.adapterVersion ||
      typeof metadata.adapterVersion !==
        'string'
    ) {
      throw new Error(
        '[StateAdapterRegistry] Adapter metadata adapterVersion must be a non-empty string.',
      );
    }

    if (
      !Array.isArray(
        metadata.supportedVersions,
      ) ||
      metadata.supportedVersions.length ===
        0
    ) {
      throw new Error(
        `[StateAdapterRegistry] Adapter "${metadata.id}" must define at least one supported version range.`,
      );
    }
  }
}