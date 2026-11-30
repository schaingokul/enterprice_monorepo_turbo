
import { EventDispatcher } from '../foundation';

import { StorageLifecycle } from './StorageLifecycle';
import { StorageState } from './StorageState';

import { ProviderRegistry } from '../registry/ProviderRegistry';
import { PluginRegistry } from '../registry/PluginRegistry';

export class StorageInitializer {
  private readonly state: StorageState;
  private readonly lifecycle: StorageLifecycle;

  private readonly providerRegistry: ProviderRegistry;
  private readonly pluginRegistry: PluginRegistry;

  private initializationPromise?: Promise<void>;
  private destructionPromise?: Promise<void>;

  private initialized = false;
  private destroyed = false;

  private readonly events: EventDispatcher;

  constructor() {
    this.state = new StorageState();

    // Create one shared dispatcher
    this.events = new EventDispatcher();

    this.lifecycle = new StorageLifecycle(
      this.state,
      this.events
    );

    this.providerRegistry = new ProviderRegistry();
    this.pluginRegistry = new PluginRegistry();
  }

  // ==========================================================
  // INITIALIZATION
  // ==========================================================

  async initialize(): Promise<void> {
    if (this.destroyed) {
      throw new Error(
        'Cannot initialize a destroyed Storage SDK.',
      );
    }

    if (this.destructionPromise) {
      throw new Error(
        'Cannot initialize while destruction is in progress.',
      );
    }

    if (this.initialized) {
      return;
    }

    if (this.initializationPromise) {
      return this.initializationPromise;
    }

    const operation = this.initializeInternal();

    this.initializationPromise = operation;

    try {
      await operation;
      this.initialized = true;
    } catch (error) {
      this.initialized = false;
      throw error;
    } finally {
      if (this.initializationPromise === operation) {
        this.initializationPromise = undefined;
      }
    }
  }

  private async initializeInternal(): Promise<void> {
    console.log(
      '[StorageInitializer] Initializing SDK core...',
    );

    await this.lifecycle.initialize();

    console.log(
      '[StorageInitializer] SDK core initialized.',
    );
  }

  // ==========================================================
  // START
  // ==========================================================

  async start(): Promise<void> {
    this.ensureInitialized();
    await this.lifecycle.start();
  }

  // ==========================================================
  // STOP
  // ==========================================================

  async stop(): Promise<void> {
    this.ensureInitialized();
    await this.lifecycle.stop();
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
      // Wait for ongoing core initialization.
      if (this.initializationPromise) {
        try {
          await this.initializationPromise;
        } catch {
          // Continue core destruction.
        }
      }

      if (this.destroyed) {
        return;
      }

      // Application resources must be cleaned up
      // by StorageConfigurator before this method.

      await this.lifecycle.destroy();

      this.initialized = false;
      this.destroyed = true;

      console.log(
        '[StorageInitializer] SDK core destroyed.',
      );
    } finally {
      this.destructionPromise = undefined;
    }
  }

  // ==========================================================
  // VALIDATION
  // ==========================================================

  private ensureInitialized(): void {
    if (
      !this.initialized ||
      this.destroyed ||
      this.destructionPromise
    ) {
      throw new Error(
        'Storage SDK core is not initialized.',
      );
    }
  }

  // ==========================================================
  // GETTERS
  // ==========================================================

  getProviderRegistry(): ProviderRegistry {
    this.ensureInitialized();
    return this.providerRegistry;
  }

  getPluginRegistry(): PluginRegistry {
    this.ensureInitialized();
    return this.pluginRegistry;
  }

  getLifecycle(): StorageLifecycle {
    return this.lifecycle;
  }

  getState(): StorageState {
    return this.state;
  }

  getEventDispatcher(): EventDispatcher {
    return this.events;
  }

  // ==========================================================
  // STATUS
  // ==========================================================

  isInitialized(): boolean {
    return this.initialized;
  }

  isDestroyed(): boolean {
    return this.destroyed;
  }
}


// import { EventDispatcher } from '../foundation';

// import type { StorageContext } from './StorageContext';
// import { StorageLifecycle } from './StorageLifecycle';
// import { StorageState } from './StorageState';

// import { ProviderRegistry } from '../registry/ProviderRegistry';

// import { PluginFactory } from '../plugins/PluginFactory';
// import { PluginRegistry } from '../registry/PluginRegistry';
// import { PluginType } from '../foundation/types/PluginType';


// import type { PluginConfig } from '../foundation/config/PluginConfig';

// import type { IStoragePlugin } from '../foundation/interfaces';
// import type { EncryptionKeyResolver } from '../plugins/encryption/EncryptionKeyResolver';

// import {
//   ProviderFactory,
//   StorageProviderType,
// } from '../providers/ProviderFactory';

// import { ProviderResolver } from '../router';
// import { DefaultRoutingStrategy } from '../router/RoutingStrategy';
// import { StorageRouter } from '../router/StorageRouter';

// import {
//   StorageConfigurationValidator,
//   type StorageBootstrapConfiguration,
// } from '../storageBootstrap/StorageConfigurationValidator';

// import type { ProviderConfig } from '../foundation';
// import type { ProviderOptions } from '../foundation';

// // ============================================================
// // STORAGE INITIALIZER
// // ============================================================

// export class StorageInitializer {
//   private readonly state: StorageState;
//   private readonly lifecycle: StorageLifecycle;

//   private readonly providerRegistry: ProviderRegistry;
//   private readonly bootstrap: StorageBootstrapConfiguration;

//   private readonly registeredProviderNames = new Set<string>();

//   private providerResolver?: ProviderResolver;
//   private routingStrategy?: DefaultRoutingStrategy;
//   private storageRouter?: StorageRouter;

//   private initializationPromise?: Promise<void>;
//   private destructionPromise?: Promise<void>;

//   private initialized = false;
//   private destroyed = false;

//   private readonly pluginRegistry: PluginRegistry;

//   private readonly registeredPluginNames = new Set<string>();
//   private readonly encryptionKeyResolver: EncryptionKeyResolver;

//   constructor(
//     providerRegistry: ProviderRegistry,
//     bootstrap: StorageBootstrapConfiguration,
//     encryptionKeyResolver: EncryptionKeyResolver,
//   ) {
//     this.providerRegistry = providerRegistry;
//     this.bootstrap = bootstrap;
//     this.encryptionKeyResolver = encryptionKeyResolver;

//     this.state = new StorageState();

//     this.lifecycle = new StorageLifecycle(
//       this.state,
//       new EventDispatcher(),
//     );

//     this.pluginRegistry = new PluginRegistry();
//   }

//   // ==========================================================
//   // INITIALIZATION
//   // ==========================================================

//   async initialize(): Promise<void> {
//     if (this.destroyed) {
//       throw new Error(
//         'Cannot initialize a destroyed Storage SDK.',
//       );
//     }

//     if (this.destructionPromise) {
//       throw new Error(
//         'Cannot initialize while destruction is in progress.',
//       );
//     }

//     if (this.initialized) return;

//     if (this.initializationPromise) {
//       return this.initializationPromise;
//     }

//     const operation = this.initializeInternal();
//     this.initializationPromise = operation;

//     try {
//       await operation;
//       this.initialized = true;
//     } catch (error) {
//       this.initialized = false;
//       throw error;
//     } finally {
//       if (this.initializationPromise === operation) {
//         this.initializationPromise = undefined;
//       }
//     }
//   }

//   // ==========================================================
//   // INTERNAL INITIALIZATION
//   // ==========================================================

//   private async initializeInternal(): Promise<void> {
//     console.log('[StorageInitializer] Starting initialization...');

//     try {
//       // STEP 1: Validate configuration.
//       this.validateConfiguration();

//       // STEP 2: Create and register providers.
//       this.registerProviders();

//       // STEP 3: Initialize providers.
//       await this.initializeProviders();

//       // STEP 4: Register plugins.
//       await this.registerPlugins();

//       // STEP 5: Initialize plugins.
//       await this.initializePlugins();

//       // STEP 6: Create resolver, strategy and router.
//       this.initializeRouter();

//       // STEP 7: Initialize lifecycle.
//       await this.lifecycle.initialize();

//       console.log('[StorageInitializer] Initialization completed.');
//     } catch (error) {
//       this.clearRouterReferences();

//       try {
//         await this.cleanupRegisteredPlugins();
//       } catch (cleanupError) {
//         console.error(
//           '[StorageInitializer] Plugin cleanup failed:',
//           cleanupError,
//         );
//       }

//       try {
        
//         await this.cleanupRegisteredProviders();
        
//       } catch (cleanupError) {
//         console.error(
//           '[StorageInitializer] Cleanup failed:',
//           cleanupError,
//         );
//       }

//       console.error(
//         '[StorageInitializer] Initialization failed:',
//         error,
//       );

//       throw error;
//     }
//   }

//   // ==========================================================
//   // CONFIGURATION VALIDATION
//   // ==========================================================

//   private validateConfiguration(): void {
//     const result = StorageConfigurationValidator.validate(
//       this.bootstrap,
//     );

//     if (!result.valid) {
//       throw new Error(
//         [
//           'Storage configuration validation failed:',
//           ...result.errors.map(error => `- ${error}`),
//         ].join('\n'),
//       );
//     }

//     for (const warning of result.warnings) {
//       console.warn(
//         '[StorageInitializer] Configuration warning:',
//         warning,
//       );
//     }
//   }

//   // ==========================================================
//   // PROVIDER REGISTRATION
//   // ==========================================================

//   private registerProviders(): void {
//     const providers =
//       this.bootstrap.configuration.providers ?? [];

//     for (const config of providers) {
//       if (config.enabled === false) continue;

//       if (this.providerRegistry.has(config.name)) {
//         throw new Error(
//           `Provider "${config.name}" is already registered.`,
//         );
//       }

//       const provider = this.createProvider(config);

//       this.providerRegistry.register(provider);

//       this.registeredProviderNames.add(config.name);

//       console.log(
//         `[StorageInitializer] Registered: ${config.name}`,
//       );
//     }
//   }

//   // ==========================================================
//   // PROVIDER OPTIONS
//   // ==========================================================

//   private getProviderOptions(
//     config: ProviderConfig,
//   ): ProviderOptions {
//     return {
//       name: config.name,
//       type: config.type,
//       platform:
//         config.platform ??
//         this.bootstrap.configuration.platform,
//       enabled: config.enabled,
//       config: config.config,
//     };
//   }

//   // ==========================================================
//   // PROVIDER CREATION
//   // ==========================================================

//   private createProvider(config: ProviderConfig) {
//     const commonOptions = this.getProviderOptions(config);

//     switch (config.type) {
//       case 'mmkv':
//         return ProviderFactory.create({
//           ...commonOptions,
//           type: StorageProviderType.MMKV,
//         });

//       case 'async-storage':
//         return ProviderFactory.create({
//           ...commonOptions,
//           type: StorageProviderType.ASYNC_STORAGE,
//         });

//       case 'secure-storage':
//         return ProviderFactory.create({
//           ...commonOptions,
//           type: StorageProviderType.SECURE_STORAGE,
//         });

//       case 'sqlite':
//         return ProviderFactory.create({
//           ...commonOptions,
//           type: StorageProviderType.SQLITE,
//         });

//       default:
//         throw new Error(
//           `Unsupported provider type: "${config.type}".`,
//         );
//     }
//   }

//   // ==========================================================
//   // PROVIDER INITIALIZATION
//   // ==========================================================

//   private async initializeProviders(): Promise<void> {
//     const providers =
//       this.bootstrap.configuration.providers ?? [];

//     for (const config of providers) {
//       if (config.enabled === false) continue;

//       await this.providerRegistry.initialize(
//         config.name,
//         this.getProviderOptions(config),
//       );

//       console.log(
//         `[StorageInitializer] Initialized: ${config.name}`,
//       );
//     }
//   }

//   // ==========================================================
//   // ROUTER INITIALIZATION
//   // ==========================================================

//   private initializeRouter(): void {
//     console.log('[StorageInitializer] Initializing router...');

//     // STEP 1: Create provider resolver.
//     this.providerResolver = new ProviderResolver(
//       this.providerRegistry,
//     );

//     // STEP 2: Create routing strategy.
//     this.routingStrategy = new DefaultRoutingStrategy(
//       this.bootstrap.providerSelection.routes,
//     );

//     // STEP 3: Validate route providers.
//     for (const route of this.bootstrap.providerSelection.routes) {
//       if (!this.providerResolver.isAvailable(route.provider)) {
//         throw new Error(
//           `Routing provider "${route.provider}" is unavailable.`,
//         );
//       }
//     }

//     // STEP 4: Create storage router.
//     this.storageRouter = new StorageRouter(
//       this.routingStrategy,
//       this.providerResolver,
//     );

//     console.log('[StorageInitializer] Router initialized.');
//   }

//   private async registerPlugins(): Promise<void> {
//   const plugins =
//     this.bootstrap.configuration.plugins ?? [];

//   for (const config of plugins) {
//     if (config.enabled === false) continue;

//     // Cache is intentionally disabled for this phase.
//     if (config.type === PluginType.CACHE) continue;

//     if (this.pluginRegistry.has(config.name)) {
//       throw new Error(
//         `Plugin "${config.name}" is already registered.`,
//       );
//     }

//     const plugin = await this.createPlugin(config);

//     this.pluginRegistry.register(plugin);

//     this.registeredPluginNames.add(config.name);

//     console.log(
//       `[StorageInitializer] Registered plugin: ${config.name}`,
//     );
//   }
// }

//     private async createPlugin(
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

// private async initializePlugins(): Promise<void> {
//   const plugins =
//     this.bootstrap.configuration.plugins ?? [];

//   const orderedPlugins = [...plugins]
//     .filter(
//       config =>
//         config.enabled !== false &&
//         config.initializeOnStartup !== false &&
//         config.type !== PluginType.CACHE,
//     )
//     .sort(
//       (a, b) =>
//         (a.order ?? 0) - (b.order ?? 0),
//     );

//   for (const config of orderedPlugins) {
//     await this.pluginRegistry.initialize(config.name);

//     console.log(
//       `[StorageInitializer] Initialized plugin: ${config.name}`,
//     );
//   }
// }

// private async cleanupRegisteredPlugins(): Promise<void> {
//   const names = Array.from(
//     this.registeredPluginNames,
//   ).reverse();

//   const errors: unknown[] = [];

//   for (const name of names) {
//     try {
//       await this.pluginRegistry.remove(name);

//       this.registeredPluginNames.delete(name);
//     } catch (error) {
//       errors.push(error);

//       console.error(
//         `[StorageInitializer] Failed to remove plugin ${name}:`,
//         error,
//       );
//     }
//   }

//   if (errors.length > 0) {
//     throw new Error(
//       `Failed to remove ${errors.length} plugin(s).`,
//     );
//   }
// }
//   // ==========================================================
//   // ROUTER CLEANUP
//   // ==========================================================

//   private clearRouterReferences(): void {
//     this.storageRouter = undefined;
//     this.routingStrategy = undefined;
//     this.providerResolver = undefined;
//   }

//   // ==========================================================
//   // PROVIDER CLEANUP
//   // ==========================================================

//   private async cleanupRegisteredProviders(): Promise<void> {
//     const names = Array.from(
//       this.registeredProviderNames,
//     ).reverse();

//     const errors: unknown[] = [];

//     for (const name of names) {
//       try {
//         await this.providerRegistry.remove(name);
//         this.registeredProviderNames.delete(name);
//       } catch (error) {
//         errors.push(error);

//         console.error(
//           `[StorageInitializer] Failed to remove ${name}:`,
//           error,
//         );
//       }
//     }

//     if (errors.length > 0) {
//       throw new Error(
//         `Failed to remove ${errors.length} provider(s).`,
//       );
//     }
//   }

//   // ==========================================================
//   // START
//   // ==========================================================

//   async start(): Promise<void> {
//     this.ensureInitialized();
//     await this.lifecycle.start();
//   }

//   // ==========================================================
//   // STOP
//   // ==========================================================

//   async stop(): Promise<void> {
//     this.ensureInitialized();
//     await this.lifecycle.stop();
//   }

//   // ==========================================================
//   // DESTROY
//   // ==========================================================

//   destroy(): Promise<void> {
//     if (this.destructionPromise) {
//       return this.destructionPromise;
//     }

//     if (this.destroyed) {
//       return Promise.resolve();
//     }

//     const operation = this.destroyInternal();
//     this.destructionPromise = operation;

//     return operation;
//   }

//   private async destroyInternal(): Promise<void> {
//     const errors: unknown[] = [];

//     try {
//       // Wait for ongoing initialization.
//       if (this.initializationPromise) {
//         try {
//           await this.initializationPromise;
//         } catch {
//           // Continue cleanup.
//         }
//       }

//       if (this.destroyed) return;

//       // Destroy lifecycle.
//       try {
//         await this.lifecycle.destroy();
//       } catch (error) {
//         errors.push(error);
//       }

//       try {
//         await this.cleanupRegisteredPlugins();
//       } catch (error) {
//         errors.push(error);
//       }

//       // Destroy owned providers.
//       try {
//         await this.cleanupRegisteredProviders();
//       } catch (error) {
//         errors.push(error);
//       }

//       // Clear router dependencies.
//       this.clearRouterReferences();

//       this.initialized = false;
//       this.destroyed = true;

//       if (errors.length > 0) {
//         throw new Error(
//           `Storage SDK destruction encountered ${errors.length} error(s).`,
//         );
//       }

//       console.log('[StorageInitializer] Destroyed successfully.');
//     } finally {
//       this.destructionPromise = undefined;
//     }
//   }

//   // ==========================================================
//   // STATE VALIDATION
//   // ==========================================================

//   private ensureInitialized(): void {
//     if (
//       !this.initialized ||
//       this.destroyed ||
//       this.destructionPromise
//     ) {
//       throw new Error('Storage SDK is not ready.');
//     }
//   }

//   // ==========================================================
//   // GETTERS
//   // ==========================================================

//   getContexts(): Readonly<Record<string, StorageContext>> {
//     return this.bootstrap.contexts;
//   }

//   getRouter(): StorageRouter {
//     this.ensureInitialized();

//     if (!this.storageRouter) {
//       throw new Error('StorageRouter is not initialized.');
//     }

//     return this.storageRouter;
//   }

//   getProviderRegistry(): ProviderRegistry {
//     this.ensureInitialized();
//     return this.providerRegistry;
//   }

//   getProviderResolver(): ProviderResolver {
//     this.ensureInitialized();

//     if (!this.providerResolver) {
//       throw new Error('ProviderResolver is not initialized.');
//     }

//     return this.providerResolver;
//   }

//   getRoutingStrategy(): DefaultRoutingStrategy {
//     this.ensureInitialized();

//     if (!this.routingStrategy) {
//       throw new Error('RoutingStrategy is not initialized.');
//     }

//     return this.routingStrategy;
//   }

//   getLifecycle(): StorageLifecycle {
//     return this.lifecycle;
//   }

//   getState(): StorageState {
//     return this.state;
//   }

//   isInitialized(): boolean {
//     return this.initialized;
//   }

//   isDestroyed(): boolean {
//     return this.destroyed;
//   }
// }


