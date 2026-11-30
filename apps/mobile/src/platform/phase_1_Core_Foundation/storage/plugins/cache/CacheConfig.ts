
export type CacheEvictionPolicy = 'LRU';

export interface MemoryCacheConfig {
  enabled: boolean;
  maxEntries: number;
  defaultTTL: number;
  evictionPolicy: CacheEvictionPolicy;
}

export interface PersistentCacheConfig {
  enabled: boolean;
  provider: string;
  defaultTTL: number;
  context: string;
}

export interface CacheConfig {
  enabled: boolean;
  strategy: 'memory' | 'persistent' | 'two-level';
  memory: MemoryCacheConfig;
  persistent: PersistentCacheConfig;
  cleanupInterval: number;
}

export type CacheConfigOverrides =
  Partial<Omit<CacheConfig, 'memory' | 'persistent'>> & {
    memory?: Partial<MemoryCacheConfig>;
    persistent?: Partial<PersistentCacheConfig>;
  };

export const defaultCacheConfig: CacheConfig = {
  enabled: true,
  strategy: 'two-level',

  memory: {
    enabled: true,
    maxEntries: 500,
    defaultTTL: 5 * 60 * 1000,
    evictionPolicy: 'LRU',
  },

  persistent: {
    enabled: true,
    provider: 'hrms-mmkv',
    defaultTTL: 60 * 60 * 1000,
    context:'hrms-mmkv',
  },

  cleanupInterval: 60 * 1000,
};

export function createCacheConfig(
  config?: CacheConfigOverrides,
): CacheConfig {
  const result: CacheConfig = {
    ...defaultCacheConfig,
    ...config,

    memory: {
      ...defaultCacheConfig.memory,
      ...config?.memory,
    },

    persistent: {
      ...defaultCacheConfig.persistent,
      ...config?.persistent,
    },
  };

  validateCacheConfig(result);

  return result;
}

function validateCacheConfig(config: CacheConfig): void {
  if (!['memory', 'persistent', 'two-level'].includes(config.strategy)) {
    throw new Error('Invalid cache strategy');
  }

  if (
    !Number.isInteger(config.memory.maxEntries) ||
    config.memory.maxEntries <= 0
  ) {
    throw new Error('Memory cache maxEntries must be a positive integer');
  }

  if (
    !Number.isFinite(config.memory.defaultTTL) ||
    config.memory.defaultTTL < 0
  ) {
    throw new Error('Memory cache defaultTTL must be finite and non-negative');
  }

  if (
    !Number.isFinite(config.persistent.defaultTTL) ||
    config.persistent.defaultTTL < 0
  ) {
    throw new Error('Persistent cache defaultTTL must be finite and non-negative');
  }

  if (
    !Number.isFinite(config.cleanupInterval) ||
    config.cleanupInterval < 0
  ) {
    throw new Error('Cache cleanupInterval must be finite and non-negative');
  }

  if (config.enabled) {
    if (config.strategy === 'memory' && !config.memory.enabled) {
      throw new Error('Memory cache must be enabled for memory strategy');
    }

    if (config.strategy === 'persistent' && !config.persistent.enabled) {
      throw new Error('Persistent cache must be enabled for persistent strategy');
    }

    if (
      config.strategy === 'two-level' &&
      (!config.memory.enabled || !config.persistent.enabled)
    ) {
      throw new Error('Both memory and persistent cache must be enabled for two-level strategy');
    }
  }

  if (
    config.persistent.enabled &&
    !config.persistent.provider.trim()
  ) {
    throw new Error('Persistent cache provider cannot be empty');
  }

  if (config.memory.evictionPolicy !== 'LRU') {
    throw new Error('Unsupported memory cache eviction policy');
  }
}
