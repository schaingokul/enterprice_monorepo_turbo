
import type { IStorageProvider } from '../interfaces';
import type { StorageConfig } from './StorageConfig';
import type { PluginConfig } from './PluginConfig';
import type { PluginRuntimeDependencies } from './PluginRuntimeDependencies';
import { StorageNamespace } from '../types/StorageNamespace';
import type { StorageContext } from '../../core';


export type PluginSecretResolver = (
  key: string,
  pluginName: string,
) => Promise<string>;

/**
 * Resolves runtime dependencies required by storage plugins.
 */
export class PluginRuntimeDependencyResolver {
  private readonly storageConfig: StorageConfig;

  private readonly providers: ReadonlyMap<string, IStorageProvider>;

  private readonly secretResolver?: PluginSecretResolver;

  private readonly contexts: Readonly<Record<string, StorageContext>>;

  constructor(
    storageConfig: StorageConfig,
    providers: ReadonlyMap<string, IStorageProvider>,
    contexts: Readonly<Record<string, StorageContext>>,
    secretResolver?: PluginSecretResolver,
  ) {
    this.storageConfig = storageConfig;
    this.providers = providers;
    this.secretResolver = secretResolver;
    this.contexts = contexts;
  }

  /**
   * Resolve runtime dependencies for a plugin.
   */
  resolve(
    pluginConfig: PluginConfig,
  ): PluginRuntimeDependencies {
    return {
      storageConfig: this.storageConfig,
      pluginConfig,
      providers: this.providers,

      getProvider: (name: string): IStorageProvider => {
        const provider = this.providers.get(name);

        if (!provider) {
          throw new Error(
            `Storage provider "${name}" is not registered. ` +
            `Required by plugin "${pluginConfig.name}".`,
          );
        }

        return provider;
      },
      
       getNamespace: (contextName: string): StorageNamespace => {

          console.log('[PluginRuntimeDependencyResolver] Requested context:', contextName);
  console.log(
    '[PluginRuntimeDependencyResolver] Registered contexts:',
    Object.keys(this.contexts),
  );
  
          const context = this.contexts[contextName];

          if (!context) {
            throw new Error(
              `Storage context "${contextName}" is not registered. ` +
              `Required by plugin "${pluginConfig.name}".`,
            );
          }

          return context.getNamespace();
        },

      hasProvider: (name: string): boolean => {
        return this.providers.has(name);
      },

      getSecret: async (key: string): Promise<string> => {
        if (!this.secretResolver) {
          throw new Error(
            `No secure secret resolver configured for plugin "${pluginConfig.name}".`,
          );
        }

        const secret = await this.secretResolver(
          key,
          pluginConfig.name,
        );

        if (
          typeof secret !== 'string' ||
          secret.trim().length === 0
        ) {
          throw new Error(
            `Secret "${key}" is unavailable for plugin "${pluginConfig.name}".`,
          );
        }

        return secret;
      },
    };
  }
}
