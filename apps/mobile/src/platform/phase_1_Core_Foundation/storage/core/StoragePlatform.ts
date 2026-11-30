
import type { StorageConfig } from '../foundation';

import { EnvironmentResolver } from '../foundation/config';

import { StorageInitializer } from './StorageInitializer';

import { StorageService } from './StorageService';

/**
 * Main Storage SDK Platform.
 *
 * Responsibilities:
 * - Provide the main SDK entry point.
 * - Manage SDK initialization.
 * - Manage SDK lifecycle.
 * - Provide access to StorageService.
 * - Maintain a singleton instance.
 */
export class StoragePlatform {
  private static instance?: StoragePlatform;

  private readonly initializer: StorageInitializer;

  private storageService?: StorageService;

  private constructor(
    config: StorageConfig,
    environmentResolver: EnvironmentResolver,
  ) {
    this.initializer = new StorageInitializer();
  }

  /**
   * Initialize the Storage SDK.
   *
   * Creates the singleton instance and initializes
   * the storage infrastructure.
   */
  static async initialize(
    config: StorageConfig,
    environmentResolver: EnvironmentResolver,
  ): Promise<StoragePlatform> {
    if (!this.instance) {
      this.instance = new StoragePlatform(
        config,
        environmentResolver,
      );
    }

    try {
      await this.instance.initializer.initialize();

      return this.instance;
    } catch (error) {
      await this.instance.initializer.destroy();

      this.instance = undefined;

      throw error;
    }
  }

  /**
   * Start the Storage SDK.
   */
  async start(): Promise<void> {
    await this.initializer.start();
  }

  /**
   * Get the Storage Service.
   */
  getStorage(): StorageService {
    if (!this.storageService) {
      throw new Error(
        'Storage SDK is not ready. StorageService has not been attached.',
      );
    }

    return this.storageService;
  }

  /**
   * Attach StorageService.
   *
   * Called internally after StorageService creation.
   */
  setStorage(service: StorageService): void {
    this.storageService = service;
  }

  /**
   * Stop the Storage SDK.
   */
  async stop(): Promise<void> {
    await this.initializer.stop();
  }

  /**
   * Destroy the Storage SDK.
   */
  async destroy(): Promise<void> {
    try {
      await this.initializer.destroy();
    } finally {
      this.storageService = undefined;

      if (StoragePlatform.instance === this) {
        StoragePlatform.instance = undefined;
      }
    }
  }

  /**
   * Get the current SDK instance.
   */
  static getInstance(): StoragePlatform {
    if (!this.instance) {
      throw new Error(
        'StoragePlatform is not initialized.',
      );
    }

    return this.instance;
  }

  /**
   * Check whether the SDK has been initialized.
   */
  isInitialized(): boolean {
    return this.initializer.isInitialized();
  }
}


// How to use this 
// import { StoragePlatform } from './core/StoragePlatform';

// import { EnvironmentResolver } from './foundation/config';

// import { storageConfiguration } from './storageConfiguration';

// const environmentResolver = new EnvironmentResolver({
//   environment: 'development',
//   application: 'mobile-app',
//   tenant: 'tenant-001',
// });

// const storagePlatform = await StoragePlatform.initialize(
//   storageConfiguration,
//   environmentResolver,
// );

// await storagePlatform.start();
