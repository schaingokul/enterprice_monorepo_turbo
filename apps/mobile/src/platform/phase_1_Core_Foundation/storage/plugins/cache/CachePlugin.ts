
import { BasePlugin } from '../BasePlugin';

import {
  createCacheConfig,
  type CacheConfig,
  type CacheConfigOverrides,
} from './CacheConfig';

import { CacheManager } from './CacheManager';
import { CacheCleanup } from './CacheCleanup';

import { PersistentCache } from './persistent/PersistentCache';
import { PersistentCacheAdapter } from './persistent/PersistentCacheAdapter';

import type { IStorageProvider } from '../../foundation/interfaces';

import type { StorageNamespace } from '../../foundation/types';

export interface CachePluginOptions {
  name?: string;
  config?: CacheConfigOverrides;
  provider?: IStorageProvider;
  namespace?: StorageNamespace;
}

export class CachePlugin extends BasePlugin {
  private readonly config: CacheConfig;
  private readonly cacheManager: CacheManager;
  private readonly cacheCleanup: CacheCleanup;

  constructor(options: CachePluginOptions = {}) {
    super({
      name: options.name ?? 'cache',
      version: '1.0.0',
    });

    this.config = createCacheConfig(options.config);

    let persistentCache: PersistentCache | undefined;

    const requiresPersistentCache =
      this.config.enabled &&
      (this.config.strategy === 'persistent' ||
        this.config.strategy === 'two-level');

    if (requiresPersistentCache) {
      if (!options.provider || !options.namespace) {
        throw new Error(
          'Persistent cache requires a provider and namespace.',
        );
      }

      const adapter = new PersistentCacheAdapter(
        options.provider,
        options.namespace,
        'cache',
      );

      persistentCache = new PersistentCache(
        adapter,
        this.config.persistent.defaultTTL,
      );
    }

    this.cacheManager = new CacheManager(
      this.config,
      persistentCache,
    );

    this.cacheCleanup = new CacheCleanup(
      this.cacheManager,
      this.config.cleanupInterval,
    );
  }

  async initialize(): Promise<void> {
    if (!this.config.enabled) {
      return;
    }

    const usesMemoryCache =
      this.config.memory.enabled &&
      (this.config.strategy === 'memory' ||
        this.config.strategy === 'two-level');

    if (usesMemoryCache && this.config.cleanupInterval > 0) {
      this.cacheCleanup.start();
    }

    console.log('Cache Plugin Initialized');
  }

  async destroy(): Promise<void> {
    this.cacheCleanup.stop();

    // Release in-memory entries without deleting persistent data.
    this.cacheManager.clearMemory();

    console.log('Cache Plugin Destroyed');
  }

  getManager(): CacheManager {
    return this.cacheManager;
  }

  getConfig(): CacheConfig {
    return this.config;
  }

  isEnabled(): boolean {
    return this.config.enabled;
  }
}
