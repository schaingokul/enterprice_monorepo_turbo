
import type { Engine } from '../../engineRegister/Engine';

import { StorageInitializer } from './core/StorageInitializer';
import { StorageConfigurator } from './core/StorageConfigurator';

import type { EncryptionKeyResolver } from './plugins/encryption/EncryptionKeyResolver';


import type { IStorageProvider } from './foundation';
import type { StorageRouter } from './router/StorageRouter';

import type { ProviderRegistry } from './registry/ProviderRegistry';

// import {storageBootstrapConfig} from './storageBootstrap/storageBootstrap/';

import type { EventDispatcher } from './foundation';

import { DevelopmentEncryptionKeyResolver } from './plugins/encryption/DevelopmentEncryptionKeyResolver';
import { StorageBootstrapConfiguration } from './storageBootstrap/StorageConfigurationValidator';
import { providerRuntimeDependencyResolver } from './providers/providerRuntimeDependencies';
import { ProviderRuntimeDependencyResolver } from './providers/ProviderRuntimeDependencyResolver';
//Cache
import { CachePlugin } from './plugins/cache/CachePlugin';
import type { CacheManager } from './plugins/cache/CacheManager';
// Encrypt
import { EncryptionPlugin } from './plugins/encryption/EncryptionPlugin';
import type { EncryptionManager } from './plugins/encryption/EncryptionManager';
// Analytics
import { AnalyticsPlugin } from './plugins/analytics/AnalyticsPlugin';

import type { MetricsCollector } from './plugins/analytics/MetricsCollector';
import type { PerformanceTracker } from './plugins/analytics/PerformanceTracker';

/**
 * StorageEngine
 *
 * Main lifecycle entry point for the Storage SDK.
 *
 * Phase 1:
 * - Initialize storage core.
 * - Initialize StorageState.
 * - Initialize StorageLifecycle.
 *
 * Phase 2 (later configuration):
 * - Configure environment.
 * - Register providers.
 * - Register plugins.
 * - Create storage contexts.
 * - Configure provider routing.
 */



export class StorageEngine implements Engine {
  readonly name = 'storage';

  private readonly storageInitializer: StorageInitializer;

  private configurator?: StorageConfigurator;

  private initialized = false;
  private configured = false;
  private disposed = false;

  private initializationPromise: Promise<void> | null = null;
  private configurationPromise: Promise<void> | null = null;
  private destructionPromise: Promise<void> | null = null;

  constructor() {
    console.log('[StorageEngine] Constructor started');

    // The initializer creates and owns the shared registries.
    this.storageInitializer = new StorageInitializer();

    console.log('[StorageEngine] Instance created:', this);
  }

  // ======================================================
  // PHASE 1: INITIALIZATION
  // ======================================================

  async initialize(): Promise<void> {
    if (this.disposed) {
      throw new Error(
        'Cannot initialize a disposed StorageEngine instance.',
      );
    }

    if (this.destructionPromise) {
      throw new Error(
        'Cannot initialize StorageEngine while disposal is in progress.',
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
    } finally {
      if (this.initializationPromise === operation) {
        this.initializationPromise = null;
      }
    }
  }

  private async initializeInternal(): Promise<void> {
    try {
      console.log('[StorageEngine] Starting core initialization...');

      await this.storageInitializer.initialize();

      this.initialized = true;

      console.log('[StorageEngine] Core initialized successfully.');
    } catch (error) {
      this.initialized = false;

      console.error('[StorageEngine] Core initialization failed:', error);

      throw error;
    }
  }

  // ======================================================
  // PHASE 2: APPLICATION CONFIGURATION
  // ======================================================

  async configure(
    bootstrap: StorageBootstrapConfiguration,
    encryptionKeyResolver: EncryptionKeyResolver,
    runtimeDependencyResolver?: ProviderRuntimeDependencyResolver,
  ): Promise<void> {
    if (!this.initialized || this.disposed) {
      throw new Error(
        'Initialize StorageEngine before configuring application storage.',
      );
    }

    if (this.destructionPromise) {
      throw new Error(
        'Cannot configure StorageEngine while disposal is in progress.',
      );
    }

    if (this.configured) {
      return;
    }

    if (this.configurationPromise) {
      return this.configurationPromise;
    }

    const operation = this.configureInternal(
      bootstrap,
      encryptionKeyResolver,
      runtimeDependencyResolver,
    );

    this.configurationPromise = operation;

    try {
      await operation;
    } finally {
      if (this.configurationPromise === operation) {
        this.configurationPromise = null;
      }
    }
  }

  private async configureInternal(
    bootstrap: StorageBootstrapConfiguration,
    encryptionKeyResolver: EncryptionKeyResolver,
    runtimeDependencyResolver?: ProviderRuntimeDependencyResolver,
  ): Promise<void> {
    try {
      console.log('[StorageEngine] Starting application configuration...');

      // Reuse the registries created in Phase 1.
      const providerRegistry =
        this.storageInitializer.getProviderRegistry();

      const pluginRegistry =
        this.storageInitializer.getPluginRegistry();

      const events = this.storageInitializer.getEventDispatcher();

      this.configurator = new StorageConfigurator(
        providerRegistry,
        pluginRegistry,
        bootstrap,
        encryptionKeyResolver,
        events,
        runtimeDependencyResolver,
      );

      await this.configurator.configure();

      this.configured = true;

      console.log('[StorageEngine] Application configuration completed.');
    } catch (error) {
      this.configured = false;

      console.error(
        '[StorageEngine] Application configuration failed:',
        error,
      );

      throw error;
    }
  }

  // ======================================================
  // START / STOP
  // ======================================================

  async start(): Promise<void> {
    this.ensureConfigured();

    await this.storageInitializer.start();
  }

  async stop(): Promise<void> {
    if (!this.initialized || this.disposed) {
      return;
    }

    await this.storageInitializer.stop();
  }

  // ======================================================
  // ROUTER
  // ======================================================

  getStorageRouter(): StorageRouter {
    this.ensureConfigured();

    if (!this.configurator) {
      throw new Error('StorageConfigurator is not available.');
    }

    return this.configurator.getRouter();
  }


  // ======================================================
  // EVENTS
  // ======================================================

  getEventDispatcher(): EventDispatcher {
    if (!this.initialized || this.disposed) {
      throw new Error(
        'StorageEngine core is not initialized or has been disposed.',
      );
    }

    return this.storageInitializer.getEventDispatcher();
  }

  // ======================================================
  // PROVIDERS
  // ======================================================

  getProvider(name: string): IStorageProvider {
    this.ensureConfigured();

    return this.storageInitializer
      .getProviderRegistry()
      .getOrThrow(name);
  }

  getProviderRegistry(): ProviderRegistry {
    if (!this.initialized || this.disposed) {
      throw new Error(
        'StorageEngine core is not initialized or has been disposed.',
      );
    }

    return this.storageInitializer.getProviderRegistry();
  }

  getPluginRegistry() {
    if (!this.initialized || this.disposed) {
      throw new Error(
        'StorageEngine core is not initialized or has been disposed.',
      );
    }

    return this.storageInitializer.getPluginRegistry();
  }

    // ======================================================
    // CACHE
    // ======================================================

    getCacheManager(pluginName: string): CacheManager {
      this.ensureConfigured();

      const plugin = this.storageInitializer
        .getPluginRegistry()
        .getOrThrow(pluginName);

      if (!(plugin instanceof CachePlugin)) {
        throw new Error(
          `Plugin "${pluginName}" is not a CachePlugin.`,
        );
      }

      if (!plugin.isEnabled()) {
        throw new Error(
          `Cache Plugin "${pluginName}" is disabled.`,
        );
      }

      return plugin.getManager();
    }

      getEncryptionManager(pluginName: string): EncryptionManager {
      this.ensureConfigured();

      const plugin = this.storageInitializer
        .getPluginRegistry()
        .getOrThrow(pluginName);

      if (!(plugin instanceof EncryptionPlugin)) {
        throw new Error(
          `Plugin "${pluginName}" is not an EncryptionPlugin.`,
        );
      }

      return plugin.getManager();
    }

    // ======================================================
    // ANALYTICS
    // ======================================================

    getAnalyticsPlugin(pluginName: string): AnalyticsPlugin {
      this.ensureConfigured();

      const plugin = this.storageInitializer
        .getPluginRegistry()
        .getOrThrow(pluginName);

      if (!(plugin instanceof AnalyticsPlugin)) {
        throw new Error(
          `Plugin "${pluginName}" is not an AnalyticsPlugin.`,
        );
      }

      return plugin;
    }

  // ======================================================
  // APPLICATION CONTEXTS
  // ======================================================

  getContexts() {
    this.ensureConfigured();

    if (!this.configurator) {
      throw new Error('StorageConfigurator is not available.');
    }

    return this.configurator.getContexts();
  }

  // ======================================================
  // DISPOSAL
  // ======================================================

  async dispose(): Promise<void> {
    if (this.destructionPromise) {
      return this.destructionPromise;
    }

    if (this.disposed) {
      return;
    }

    const operation = this.disposeInternal();

    this.destructionPromise = operation;

    try {
      await operation;
    } finally {
      if (this.destructionPromise === operation) {
        this.destructionPromise = null;
      }
    }
  }

  private async disposeInternal(): Promise<void> {
    console.log('[StorageEngine] Disposing...');

    // Wait for Phase 1 initialization.
    if (this.initializationPromise) {
      try {
        await this.initializationPromise;
      } catch {
        // Continue cleanup.
      }
    }

    // Wait for Phase 2 configuration.
    if (this.configurationPromise) {
      try {
        await this.configurationPromise;
      } catch {
        // Continue cleanup.
      }
    }

    const errors: unknown[] = [];

    // Application resources must be cleaned up first.
    if (this.configurator) {
      try {
        await this.configurator.destroy();
      } catch (error) {
        errors.push(error);
      }
    }

    // Destroy core infrastructure after application resources.
    try {
      await this.storageInitializer.destroy();
    } catch (error) {
      errors.push(error);
    }

    if (errors.length > 0) {
      throw new Error(
        `StorageEngine disposal encountered ${errors.length} error(s): ${errors.map(String).join('; ')}`,
      );
    }

    this.configured = false;
    this.initialized = false;
    this.disposed = true;

    console.log('[StorageEngine] Disposed successfully.');
  }

  // ======================================================
  // VALIDATION
  // ======================================================

  private ensureConfigured(): void {
    if (!this.initialized || this.disposed) {
      throw new Error(
        'StorageEngine core is not initialized or has been disposed.',
      );
    }

    if (!this.configured || !this.configurator) {
      throw new Error(
        'Configure StorageEngine before accessing application storage.',
      );
    }
  }

  // ======================================================
  // STATUS
  // ======================================================

  isInitialized(): boolean {
    return this.initialized;
  }

  isConfigured(): boolean {
    return this.configured;
  }

  isDisposed(): boolean {
    return this.disposed;
  }

  isInitializing(): boolean {
    return this.initializationPromise !== null;
  }

  isConfiguring(): boolean {
    return this.configurationPromise !== null;
  }

  isDisposing(): boolean {
    return this.destructionPromise !== null;
  }
}

// export class StorageEngine implements Engine {
//   readonly name = 'storage';

//   private readonly providerRegistry: ProviderRegistry;

//   private readonly storageInitializer: StorageInitializer;

//   private initialized = false;

//   private disposed = false;

//   private initializationPromise: Promise<void> | null = null;

//   private destructionPromise: Promise<void> | null = null;

//   constructor() {
//      console.log('[StorageEngine] Constructor started');
//     this.providerRegistry = new ProviderRegistry();


//      const encryptionKeyResolver =
//     new DevelopmentEncryptionKeyResolver();

//     this.storageInitializer = new StorageInitializer(
//       this.providerRegistry,
//       storageBootstrapConfig,
//        encryptionKeyResolver,
//     );
//      console.log('[StorageEngine] Instance created:', this);
//   }

//   // ======================================================
//   // INITIALIZATION
//   // ======================================================

//   /**
//    * Initialize the Storage Engine core.
//    *
//    * Prevents:
//    * - Duplicate initialization.
//    * - Concurrent initialization operations.
//    * - Initialization after disposal.
//    */
//   async initialize(): Promise<void> {

//     console.log('[StorageEngine] initialize() called');
//     console.log('[StorageEngine] Current status:', {
//       initialized: this.initialized,
//       disposed: this.disposed,
//       hasInitializationPromise: !!this.initializationPromise,
//     });
    
//     // Check whether this engine instance was permanently disposed.
//     if (this.disposed) {
//       throw new Error(
//         'Cannot initialize a disposed StorageEngine instance.',
//       );
//     }

//     // Prevent initialization while disposal is in progress.
//     if (this.destructionPromise) {
//       throw new Error(
//         'Cannot initialize StorageEngine while disposal is in progress.',
//       );
//     }

//     // Reuse an already initialized engine.
//     if (this.initialized) {
//       return;
//     }

//     // Wait for an existing initialization operation.
//     if (this.initializationPromise) {
//       return this.initializationPromise;
//     }

//     // Start initialization only once.
//     const operation = this.initializeInternal();

//     this.initializationPromise = operation;

//     try {
//       await operation;
//     } finally {
//       // Clear only the promise belonging to this operation.
//       if (this.initializationPromise === operation) {
//         this.initializationPromise = null;
//       }
//     }
//   }

//   public getStorageRouter(): StorageRouter {
//     console.log('[StorageEngine] getStorageRouter() called');

//   if (!this.initialized || this.disposed) {
//     throw new Error(
//       'StorageEngine must be initialized before accessing the router.',
//     );
//   }
//   console.log('[StorageEngine] Router retrieved:', !!this.storageInitializer.getRouter());
//   return this.storageInitializer.getRouter();
// }

// public getProvider(name: string): IStorageProvider {
//    console.log('[StorageEngine] getProvider() called:', name);
//   if (!this.initialized || this.disposed) {
//     throw new Error(
//       'StorageEngine must be initialized before accessing providers.',
//     );
//   }

//    console.log('[StorageEngine] Provider retrieved:', {
//     name,
//     found: !!this.providerRegistry.getOrThrow(name),
//   });
  
//   return this.providerRegistry.getOrThrow(name);
// }

//   /**
//    * Internal core initialization workflow.
//    */
//   private async initializeInternal(): Promise<void> {
//     try {
//       console.log(
//         '[StorageEngine] Starting core initialization...',
//       );

//       // Initialize storage state and lifecycle only.
//       await this.storageInitializer.initialize();

//       this.initialized = true;

//       console.log(
//         '[StorageEngine] Core initialized successfully.',
//       );
//     } catch (error) {
//       this.initialized = false;

//       console.error(
//         '[StorageEngine] Core initialization failed:',
//         error,
//       );

//       throw error;
//     }
//   }

//   // ======================================================
//   // DISPOSAL
//   // ======================================================

//   /**
//    * Dispose the Storage Engine.
//    *
//    * Multiple disposal calls share the same promise.
//    */
//   async dispose(): Promise<void> {
//     // Reuse an ongoing disposal operation.
//     if (this.destructionPromise) {
//       return this.destructionPromise;
//     }

//     // Do not dispose the same instance repeatedly.
//     if (this.disposed) {
//       return;
//     }

//     const operation = this.disposeInternal();

//     this.destructionPromise = operation;

//     try {
//       await operation;
//     } finally {
//       if (this.destructionPromise === operation) {
//         this.destructionPromise = null;
//       }
//     }
//   }

//   /**
//    * Internal disposal workflow.
//    */
//   private async disposeInternal(): Promise<void> {
//     try {
//       console.log(
//         '[StorageEngine] Disposing...',
//       );

//       // Wait for ongoing initialization.
//       if (this.initializationPromise) {
//         try {
//           await this.initializationPromise;
//         } catch {
//           // Continue cleanup after initialization failure.
//         }
//       }

//       // Destroy the storage core.
//       await this.storageInitializer.destroy();

//       this.initialized = false;

//       this.disposed = true;

//       this.initializationPromise = null;

//       console.log(
//         '[StorageEngine] Disposed successfully.',
//       );
//     } catch (error) {
//       console.error(
//         '[StorageEngine] Disposal failed:',
//         error,
//       );

//       throw error;
//     }
//   }

//   // ======================================================
//   // STATUS
//   // ======================================================

//   /**
//    * Check whether StorageEngine is initialized.
//    */
//   isInitialized(): boolean {
//     return this.initialized;
//   }

//   /**
//    * Check whether StorageEngine has been disposed.
//    */
//   isDisposed(): boolean {
//     return this.disposed;
//   }

//   /**
//    * Check whether initialization is currently running.
//    */
//   isInitializing(): boolean {
//     return this.initializationPromise !== null;
//   }

//   /**
//    * Check whether disposal is currently running.
//    */
//   isDisposing(): boolean {
//     return this.destructionPromise !== null;
//   }

//   // ======================================================
//   // PROVIDER REGISTRY
//   // ======================================================

//   /**
//    * Expose the existing ProviderRegistry.
//    *
//    * Providers will be registered during Phase 2.
//    */
//   getProviderRegistry(): ProviderRegistry {
//     if (!this.initialized || this.disposed) {
//       throw new Error(
//         'StorageEngine core is not initialized or has been disposed.',
//       );
//     }

//     return this.providerRegistry;
//   }
// }
