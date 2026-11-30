
import { IStorageProvider } from '../interfaces';
import { StorageNamespace } from '../types/StorageNamespace';
import type { PluginConfig } from './PluginConfig';
import { StorageConfig } from './StorageConfig';

/**
 * Runtime dependencies available to storage plugins.
 *
 * Provides access to SDK configuration, plugin configuration,
 * and registered storage providers.
 */
export interface PluginRuntimeDependencies {
  /**
   * Complete SDK configuration.
   */
  readonly storageConfig: StorageConfig;

  /**
   * Configuration of the current plugin instance.
   */
  readonly pluginConfig: PluginConfig;

  /**
   * Registered storage providers, indexed by provider instance name.
   */
  readonly providers: ReadonlyMap<string, IStorageProvider>;

  /**
   * Resolve a registered provider by its instance name.
   */
  getProvider(name: string): IStorageProvider;

  /**
   * Resolve a secret from a secure runtime source.
   */
  getSecret(key: string): Promise<string>;

  getNamespace(contextName: string): StorageNamespace;

  /**
   * Check whether a provider instance is registered.
   */
  hasProvider(name: string): boolean;
}

