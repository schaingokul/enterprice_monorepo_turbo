
import type { StorageContext } from './StorageContext';

import { ProviderRegistry } from '../registry/ProviderRegistry';
import { PluginRegistry } from '../registry/PluginRegistry';

import { PluginFactory } from '../plugins/PluginFactory';
import { PluginType } from '../foundation/types/PluginType';

import type { PluginConfig } from '../foundation/config/PluginConfig';
import type { IStoragePlugin ,IStorageProvider} from '../foundation/interfaces';
import type { EncryptionKeyResolver } from '../plugins/encryption/EncryptionKeyResolver';

import {
  ProviderFactory,
  StorageProviderType,
} from '../providers/ProviderFactory';

import { ProviderResolver } from '../router';
import { DefaultRoutingStrategy } from '../router/RoutingStrategy';
import { StorageRouter } from '../router/StorageRouter';

import {
  StorageConfigurationValidator,
  type StorageBootstrapConfiguration,
} from '../storageBootstrap/StorageConfigurationValidator';

import type { ProviderConfig ,ProviderOptions} from '../foundation';
import { ProviderRuntimeDependencyResolver } from '../providers/ProviderRuntimeDependencyResolver';

import { PluginRuntimeDependencyResolver } from '../foundation/config/PluginRuntimeDependencyResolver';

import { EventDispatcher } from '../foundation';

// ============================================================
// STORAGE CONFIGURATOR
// ============================================================

export class StorageConfigurator {
  private readonly providerRegistry: ProviderRegistry;
  private readonly pluginRegistry: PluginRegistry;

  private readonly bootstrap: StorageBootstrapConfiguration;
  private readonly encryptionKeyResolver: EncryptionKeyResolver;

  private readonly registeredProviderNames = new Set<string>();
  private readonly registeredPluginNames = new Set<string>();

    /**
   * Provider instance references supplied to plugin dependencies.
   *
   * This map is an index of existing provider instances.
   * Provider lifecycle remains managed by ProviderRegistry.
   */
  private readonly providerInstances = new Map<
    string,
    IStorageProvider
  >();

  private providerResolver?: ProviderResolver;
  private routingStrategy?: DefaultRoutingStrategy;
  private storageRouter?: StorageRouter;

  private pluginRuntimeDependencyResolver?: PluginRuntimeDependencyResolver;

  private configurationPromise?: Promise<void>;
  private destructionPromise?: Promise<void>;

  private configured = false;
  private destroyed = false;
  private cleanupFailed = false;

  private readonly runtimeDependencyResolver?: ProviderRuntimeDependencyResolver;

  private readonly events: EventDispatcher;

  constructor(
    providerRegistry: ProviderRegistry,
    pluginRegistry: PluginRegistry,
    bootstrap: StorageBootstrapConfiguration,
    encryptionKeyResolver: EncryptionKeyResolver,
     events: EventDispatcher,
    runtimeDependencyResolver?: ProviderRuntimeDependencyResolver,
  ) {
    this.providerRegistry = providerRegistry;
    this.pluginRegistry = pluginRegistry;
    this.bootstrap = bootstrap;
    this.encryptionKeyResolver = encryptionKeyResolver;
    this.events = events;
    this.runtimeDependencyResolver = runtimeDependencyResolver;
  }

  // ==========================================================
  // CONFIGURATION
  // ==========================================================

  async configure(): Promise<void> {
    if (this.destroyed) {
      throw new Error(
        'Cannot configure a destroyed StorageConfigurator.',
      );
    }

    if (this.destructionPromise) {
      throw new Error(
        'Cannot configure while destruction is in progress.',
      );
    }

    if (this.configured) {
      return;
    }

    if (this.cleanupFailed) {
      throw new Error(
        'Previous configuration cleanup failed. Destroy the configurator before retrying.',
      );
    }

    if (this.configurationPromise) {
      return this.configurationPromise;
    }

    const operation = this.configureInternal();

    this.configurationPromise = operation;

    try {
      await operation;
      this.configured = true;
    } finally {
      if (this.configurationPromise === operation) {
        this.configurationPromise = undefined;
      }
    }
  }

  private async configureInternal(): Promise<void> {
    console.log(
      '[StorageConfigurator] Starting application configuration...',
    );

    try {
      // STEP 1: Validate configuration.
      this.validateConfiguration();

      // STEP 2: Register providers.
      this.registerProviders();

      // STEP 3: Initialize providers.
      await this.initializeProviders();

       // STEP 4: Create plugin runtime dependency resolver.
       this.initializePluginRuntimeDependencyResolver();

      // STEP 4: Register plugins.
      await this.registerPlugins();

      // STEP 5: Initialize plugins.
      await this.initializePlugins();

      // STEP 6: Initialize router.
      this.initializeRouter();

      console.log(
        '[StorageConfigurator] Configuration completed.',
      );
    } catch (error) {
      this.clearRouterReferences();

      const cleanupErrors: unknown[] = [];

      let pluginCleanupSucceeded = true;

      try {
        await this.cleanupRegisteredPlugins();
      } catch (cleanupError) {
        pluginCleanupSucceeded = false;
        cleanupErrors.push(cleanupError);
      }

      if (pluginCleanupSucceeded) {
        try {
          await this.cleanupRegisteredProviders();
        } catch (cleanupError) {
          cleanupErrors.push(cleanupError);
        }
      }

      if (cleanupErrors.length > 0) {
        this.cleanupFailed = true;

        throw new Error(
          [
            'Storage configuration failed.',
            `Original error: ${String(error)}`,
            ...cleanupErrors.map(
              cleanupError =>
                `Cleanup error: ${String(cleanupError)}`,
            ),
          ].join('\n'),
        );
      }

      throw error;
    }
  }

  // ==========================================================
  // CONFIGURATION VALIDATION
  // ==========================================================

  private validateConfiguration(): void {
    const result = StorageConfigurationValidator.validate(
      this.bootstrap,
    );

    if (!result.valid) {
      throw new Error(
        [
          'Storage configuration validation failed:',
          ...result.errors.map(error => `- ${error}`),
        ].join('\n'),
      );
    }

    for (const warning of result.warnings) {
      console.warn(
        '[StorageConfigurator] Configuration warning:',
        warning,
      );
    }
  }

  // ==========================================================
  // PROVIDER REGISTRATION
  // ==========================================================

  private registerProviders(): void {
    const providers =
      this.bootstrap.configuration.providers ?? [];

    for (const config of providers) {
      if (config.enabled === false) {
        continue;
      }

      if (this.providerRegistry.has(config.name)) {
        throw new Error(
          `Provider "${config.name}" is already registered.`,
        );
      }

      const provider = this.createProvider(config);

      this.providerRegistry.register(provider);

      this.providerInstances.set(config.name, provider);

      this.registeredProviderNames.add(config.name);

      console.log(
        `[StorageConfigurator] Registered provider: ${config.name}`,
      );
    }
  }

  // ==========================================================
  // PROVIDER OPTIONS
  // ==========================================================

  private getProviderOptions(
    config: ProviderConfig,
  ): ProviderOptions {

     const runtimeDependencies = this.runtimeDependencyResolver?.resolve( config.name, config.type, );
        
    return {
      name: config.name,
      type: config.type,
      platform: config.platform ?? this.bootstrap.configuration.platform,
      enabled: config.enabled,
      config: {
        ...config.config,
        ...runtimeDependencies,
      }
    };
  }

  // ==========================================================
  // PROVIDER CREATION
  // ==========================================================

  private createProvider(config: ProviderConfig) {
    const commonOptions = this.getProviderOptions(config);

    switch (config.type) {
      case 'mmkv':
        return ProviderFactory.create({
          ...commonOptions,
          type: StorageProviderType.MMKV,
        });

      case 'async-storage':
        return ProviderFactory.create({
          ...commonOptions,
          type: StorageProviderType.ASYNC_STORAGE,
        });

      case 'secure-storage':
        return ProviderFactory.create({
          ...commonOptions,
          type: StorageProviderType.SECURE_STORAGE,
        });

      case 'sqlite':
        return ProviderFactory.create({
          ...commonOptions,
          type: StorageProviderType.SQLITE,
        });

      default:
        throw new Error(
          `Unsupported provider type: "${config.type}".`,
        );
    }
  }

  // ==========================================================
  // PROVIDER INITIALIZATION
  // ==========================================================

  private async initializeProviders(): Promise<void> {
    const providers =
      this.bootstrap.configuration.providers ?? [];

    for (const config of providers) {
      if (config.enabled === false) {
        continue;
      }

      await this.providerRegistry.initialize(
        config.name,
        this.getProviderOptions(config),
      );

      console.log(
        `[StorageConfigurator] Initialized provider: ${config.name}`,
      );
    }
  }

  // ==========================================================
  // PLUGIN RUNTIME DEPENDENCIES
  // ==========================================================

  private initializePluginRuntimeDependencyResolver(): void {
    this.pluginRuntimeDependencyResolver =
      new PluginRuntimeDependencyResolver(
        this.bootstrap.configuration,
        this.providerInstances,
        this.bootstrap.contexts,
        async (keyReference: string) => {
          return this.encryptionKeyResolver.resolve(keyReference);
        },
      );

    console.log(
      '[StorageConfigurator] Plugin runtime dependencies initialized.',
    );
  }

  // ==========================================================
  // PLUGIN REGISTRATION
  // ==========================================================

  private async registerPlugins(): Promise<void> {
    const plugins =
      this.bootstrap.configuration.plugins ?? [];

    for (const config of plugins) {
      if (config.enabled === false) {
        continue;
      }

      // Cache is intentionally disabled for this phase.
      // if (config.type === PluginType.CACHE) {
      //   continue;
      // }

      if (this.pluginRegistry.has(config.name)) {
        throw new Error(
          `Plugin "${config.name}" is already registered.`,
        );
      }

      const plugin = await this.createPlugin(config);

      this.pluginRegistry.register(plugin);

      this.registeredPluginNames.add(config.name);

      console.log(
        `[StorageConfigurator] Registered plugin: ${config.name}`,
      );
    }
  }

  // ==========================================================
  // PLUGIN CREATION
  // ==========================================================

    private async createPlugin(
      config: PluginConfig,
    ): Promise<IStoragePlugin> {

      if (!this.pluginRuntimeDependencyResolver) {
        throw new Error(
          'Plugin runtime dependency resolver is not initialized.',
        );
      }

      // Resolve runtime dependencies for this plugin.
      const dependencies =
        this.pluginRuntimeDependencyResolver.resolve(config);

      // Create plugin using the updated factory.
      return PluginFactory.create(
        config,
        dependencies,
      );
    }
  // private async createPlugin(
  //   config: PluginConfig,
  // ): Promise<IStoragePlugin> {
  //   const baseOptions = {
  //     name: config.name,
  //   };

  //   switch (config.type) {
  //     case PluginType.TTL:
  //       return PluginFactory.create({
  //         ...baseOptions,
  //         type: PluginType.TTL,
  //         config: config.config,
  //       });

  //     case PluginType.ENCRYPTION: {
  //       const keyReference = config.config?.keyReference;

  //       if (
  //         typeof keyReference !== 'string' ||
  //         keyReference.trim().length === 0
  //       ) {
  //         throw new Error(
  //           `Encryption plugin "${config.name}" requires a valid keyReference.`,
  //         );
  //       }

  //       const secretKey =
  //         await this.encryptionKeyResolver.resolve(keyReference);

  //       if (
  //         typeof secretKey !== 'string' ||
  //         secretKey.trim().length === 0
  //       ) {
  //         throw new Error(
  //           `Encryption key resolution failed for plugin "${config.name}".`,
  //         );
  //       }

  //       return PluginFactory.create({
  //         ...baseOptions,
  //         type: PluginType.ENCRYPTION,
  //         secretKey,
  //       });
  //     }

  //     case PluginType.ANALYTICS:
  //       return PluginFactory.create({
  //         ...baseOptions,
  //         type: PluginType.ANALYTICS,
  //       });

  //     case PluginType.SYNC:
  //       return PluginFactory.create({
  //         ...baseOptions,
  //         type: PluginType.SYNC,
  //       });

  //     case PluginType.CACHE:
  //       throw new Error(
  //         'Cache plugin is disabled in the current bootstrap configuration.',
  //       );

  //     default:
  //       throw new Error(
  //         `Unsupported plugin type: "${config.type}".`,
  //       );
  //   }
  // }

  // ==========================================================
  // PLUGIN INITIALIZATION
  // ==========================================================

  private async initializePlugins(): Promise<void> {
      const plugins =
        this.bootstrap.configuration.plugins ?? [];

      const pluginsToInitialize = plugins.filter(
      config =>
        config.enabled !== false &&
        config.initializeOnStartup !== false
        // config.type !== PluginType.CACHE,
    );

    for (const config of pluginsToInitialize) {
      if (!this.pluginRegistry.has(config.name)) {
        continue;
      }

      await this.pluginRegistry.initialize(config.name);

      console.log(
        `[StorageConfigurator] Initialized plugin: ${config.name}`,
      );
    }
  }

  // ==========================================================
  // ROUTER INITIALIZATION
  // ==========================================================

  private initializeRouter(): void {
    console.log(
      '[StorageConfigurator] Initializing router...',
    );

    // STEP 1: Provider resolver.
    this.providerResolver = new ProviderResolver(
      this.providerRegistry,
    );

    // STEP 2: Routing strategy.
    this.routingStrategy = new DefaultRoutingStrategy(
      this.bootstrap.providerSelection.routes,
    );

    // STEP 3: Validate route providers.
    for (const route of this.bootstrap.providerSelection.routes) {
      if (!this.providerResolver.isAvailable(route.provider)) {
        throw new Error(
          `Routing provider "${route.provider}" is unavailable.`,
        );
      }
    }

    // STEP 4: Storage router.
    this.storageRouter = new StorageRouter(
      this.routingStrategy,
      this.providerResolver,
    );

    console.log(
      '[StorageConfigurator] Router initialized.',
    );
  }

  // ==========================================================
  // ROUTER CLEANUP
  // ==========================================================

  private clearRouterReferences(): void {
    this.storageRouter = undefined;
    this.routingStrategy = undefined;
    this.providerResolver = undefined;
  }

  // ==========================================================
  // PLUGIN CLEANUP
  // ==========================================================

  private async cleanupRegisteredPlugins(): Promise<void> {
    const names = Array.from(
      this.registeredPluginNames,
    ).reverse();

    const errors: unknown[] = [];

    for (const name of names) {
      try {
        await this.pluginRegistry.remove(name);

        this.registeredPluginNames.delete(name);
      } catch (error) {
        errors.push(error);

        console.error(
          `[StorageConfigurator] Failed to remove plugin ${name}:`,
          error,
        );
      }
    }

    if (errors.length > 0) {
      throw new Error(
        `Failed to remove ${errors.length} plugin(s).`,
      );
    }
  }

  // ==========================================================
  // PROVIDER CLEANUP
  // ==========================================================

  private async cleanupRegisteredProviders(): Promise<void> {
    // const names = Array.from(
    //   this.registeredProviderNames,
    // ).reverse();

    const names = [...this.registeredProviderNames].reverse();

    const errors: unknown[] = [];

    for (const name of names) {
      try {
        await this.providerRegistry.remove(name);

        this.registeredProviderNames.delete(name);

        this.providerInstances.delete(name);
      } catch (error) {
        errors.push(error);

        console.error(
          `[StorageConfigurator] Failed to remove provider ${name}:`,
          error,
        );
      }
    }

    if (errors.length > 0) {
      throw new Error(
        `Failed to remove ${errors.length} provider(s).`,
      );
    }
  }

  // ==========================================================
  // DESTROY
  // ==========================================================

  destroy(): Promise<void> {
    if (this.destructionPromise) {
      return this.destructionPromise;
    }

    if (this.destroyed) {
      return Promise.resolve();
    }

    const operation = this.destroyInternal();

    this.destructionPromise = operation;

    return operation;
  }

  private async destroyInternal(): Promise<void> {
    try {
      // Wait for ongoing configuration.
      if (this.configurationPromise) {
        try {
          await this.configurationPromise;
        } catch {
          // Continue cleanup after configuration failure.
        }
      }

      const errors: unknown[] = [];

      this.clearRouterReferences();
      let pluginCleanupSucceeded = true;

      try {
        await this.cleanupRegisteredPlugins();
      } catch (error) {
        pluginCleanupSucceeded = false;
        errors.push(error);
      }

      if (pluginCleanupSucceeded) {
        try {
          await this.cleanupRegisteredProviders();
        } catch (error) {
          errors.push(error);
        }
      }

      if (errors.length > 0) {
        this.cleanupFailed = true;

        throw new Error(
          `StorageConfigurator destruction encountered ${errors.length} cleanup error(s).`,
        );
      }

      this.configured = false;
      this.destroyed = true;
      this.cleanupFailed = false;

      console.log(
        '[StorageConfigurator] Destroyed successfully.',
      );
    } finally {
      this.destructionPromise = undefined;
    }
  }

  // ==========================================================
  // GETTERS
  // ==========================================================

  getContexts(): Readonly<Record<string, StorageContext>> {
    this.ensureConfigured();
    return this.bootstrap.contexts;
  }

  getRouter(): StorageRouter {
    this.ensureConfigured();

    if (!this.storageRouter) {
      throw new Error(
        'StorageRouter is not initialized.',
      );
    }

    return this.storageRouter;
  }

  getProviderRegistry(): ProviderRegistry {
    this.ensureConfigured();
    return this.providerRegistry;
  }

  getProviderResolver(): ProviderResolver {
    this.ensureConfigured();

    if (!this.providerResolver) {
      throw new Error(
        'ProviderResolver is not initialized.',
      );
    }

    return this.providerResolver;
  }

  getRoutingStrategy(): DefaultRoutingStrategy {
    this.ensureConfigured();

    if (!this.routingStrategy) {
      throw new Error(
        'RoutingStrategy is not initialized.',
      );
    }

    return this.routingStrategy;
  }

  getEventDispatcher(): EventDispatcher {
    this.ensureConfigured();
    return this.events;
  }

  // ==========================================================
  // STATUS
  // ==========================================================

  private ensureConfigured(): void {
    if (
      !this.configured ||
      this.destroyed ||
      this.destructionPromise
    ) {
      throw new Error(
        'Storage application configuration is not ready.',
      );
    }
  }

  isConfigured(): boolean {
    return this.configured;
  }

  isDestroyed(): boolean {
    return this.destroyed;
  }
}
