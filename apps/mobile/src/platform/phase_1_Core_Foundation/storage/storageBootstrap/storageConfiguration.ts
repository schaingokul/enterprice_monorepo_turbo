
// import {
//   PLUGIN_NAMES,
//   PROVIDER_NAMES,
// } from '../foundation';

// import type { StorageConfig } from '../foundation/config';

// export const storageAppConfig = {
//   application: 'hrms',
// };

// export type StorageProviderIds = {
//   readonly mmkv: string;
//   readonly asyncStorage: string;
//   readonly secureStorage: string;
//   readonly sqlite: string;
// };

// export const createStorageProviderIds = (
//   application: string,
// ): StorageProviderIds => ({
//   mmkv: `${application}-mmkv`,
//   asyncStorage: `${application}-async-storage`,
//   secureStorage: `${application}-secure-storage`,
//   sqlite: `${application}-sqlite`,
// });

// export const storageProviderIds =
//   createStorageProviderIds(storageAppConfig.application);

// export type StoragePluginIds = {
//   readonly cache: string;
//   readonly ttl: string;
//   readonly encryption: string;
//   readonly sync: string;
//   readonly analytics: string;
// };

// export const createStoragePluginIds = (
//   application: string,
// ): StoragePluginIds => ({
//   cache: `${application}-cache`,
//   ttl: `${application}-ttl`,
//   encryption: `${application}-encryption`,
//   sync: `${application}-sync`,
//   analytics: `${application}-analytics`,
// });

// export const storagePluginIds =
//   createStoragePluginIds(storageAppConfig.application);

// export const storageConfiguration: StorageConfig = {
//   platform: 'mobile',

//   debug: true,

//   defaultNamespace: storageAppConfig.application,

//   defaultProvider: storageProviderIds.mmkv,

//   providers: [
//     {
//       name: storageProviderIds.mmkv,
//       type: PROVIDER_NAMES.MMKV,
//       enabled: true,
//       priority: 1,
//       config: {
//         mmkv: {
//           readOnly: false,
//         },
//       },
//     },
//     {
//       name: storageProviderIds.asyncStorage,
//       type: PROVIDER_NAMES.ASYNC_STORAGE,
//       enabled: true,
//       priority: 2,
//       config: {
//         id: 'hrms-async',
//         prefix: 'hrms',
//       },
//     },
//     {
//       name: storageProviderIds.secureStorage,
//       type: PROVIDER_NAMES.SECURE_STORAGE,
//       enabled: true,
//       priority: 3,
//       config: {
//         service: 'com.hrms.secure',
//         prefix: 'hrms-secure',
//       },
//     },
//     {
//       name: storageProviderIds.sqlite,
//       type: PROVIDER_NAMES.SQLITE,
//       enabled: false,
//       priority: 4,
//       config: {
//         name: 'hrms-storage.db',
//         location: 'default',
//       },
//     },
//   ],

//   plugins: [
//     {
//       name: storagePluginIds.cache,
//       type: PLUGIN_NAMES.CACHE,
//       enabled: true,
//       order: 1,
//       initializeOnStartup: true,
//       config: {
//         enabled: true,
//         strategy: 'two-level',

//         memory: {
//           enabled: true,
//           maxEntries: 500,
//           defaultTTL: 5 * 60 * 1000,
//           evictionPolicy: 'LRU',
//         },

//         persistent: {
//           enabled: true,
//           provider: storageProviderIds.mmkv,
//           defaultTTL: 60 * 60 * 1000,
//         },

//         cleanupInterval: 60 * 1000,
//       },
//     },
//     {
//       name: storagePluginIds.encryption,
//       type: PLUGIN_NAMES.ENCRYPTION,
//       enabled: true,
//       order: 2,
//       initializeOnStartup: true,
//     },
//     {
//       name: storagePluginIds.ttl,
//       type: PLUGIN_NAMES.TTL,
//       enabled: true,
//       order: 3,
//       initializeOnStartup: true,
//       config: {
//         enabled: true,
//         defaultTTL: 60 * 60 * 1000,
//         autoCleanup: true,
//         cleanupInterval: 60 * 1000,
//         persistExpiration: true,
//       },
//     },
//     {
//       name: storagePluginIds.analytics,
//       type: PLUGIN_NAMES.ANALYTICS,
//       enabled: false,
//       order: 4,
//       initializeOnStartup: false,
//     },
//     {
//       name: storagePluginIds.sync,
//       type: PLUGIN_NAMES.SYNC,
//       enabled: false,
//       initializeOnStartup: false,
//       order: 5,
//     },
//   ],
// };



import { PLUGIN_NAMES, type StorageConfig } from '../foundation';
import type { ProviderConfig } from '../foundation';
import type { PluginConfig } from '../foundation';

// ============================================================
// 1. PROVIDER CONFIGURATION
// ============================================================

export const providerConfiguration: readonly ProviderConfig[] = [
  {
    name: 'hrms-preferences',
    type: 'mmkv',
    enabled: true,
    priority: 1,

    config: {
      mmkv: {
        readOnly: false,
      },
    },
  },
   // AsyncStorage Provider
  {
    name: 'hrms-async-storage',
    type: 'async-storage',
    enabled: true,
    priority: 2,
  },
   // Secure Storage Provider
  {
    name: 'hrms-secure-storage',
    type: 'secure-storage',
    enabled: true,
    priority: 3,

    config: {
      secureStorage: {
        service: 'com.hrms.storage.secure',
        prefix: 'hrms',
      },
    },
  },
  // SQLite Provider
  {
    name: 'hrms-sqlite',
    type: 'sqlite',
    enabled: false,
    priority: 4,
    //  config: {
    //   connection: databaseConnection,
    // },
  },
];

// ============================================================
// 2. PLUGIN CONFIGURATION
// ============================================================

// Plugins temporarily disabled.
// Cache integration will be added after MMKV testing.

export const storageAppConfig = {
  application: 'hrms',
};

export type StoragePluginIds = {
  readonly cache: string;
  readonly ttl: string;
  readonly encryption: string;
  readonly sync: string;
  readonly analytics: string;
};

export const createStoragePluginIds = (
  application: string,
): StoragePluginIds => ({
  cache: `${application}-cache`,
  ttl: `${application}-ttl`,
  encryption: `${application}-encryption`,
  sync: `${application}-sync`,
  analytics: `${application}-analytics`,
});

export const storagePluginIds =
  createStoragePluginIds(storageAppConfig.application);

export const pluginConfiguration: readonly PluginConfig[] = [
   // CACHE PLUGIN
  // ----------------------------------------------------------
  {
    name: storagePluginIds.cache,
    type: PLUGIN_NAMES.CACHE,
    enabled: true,
    order: 1,
    initializeOnStartup: true,

    config: {
      enabled: true,
      strategy: "memory", // "persistent", 'memory', 'two-level'

      memory: {
        enabled: true,
        maxEntries: 500,
        defaultTTL: 5 * 60 * 1000,
        evictionPolicy: 'LRU',
      },

      persistent: {
        enabled: false,
        provider: 'hrms-preferences',
        context: 'auth',
        defaultTTL: 60 * 60 * 1000,
      },

      cleanupInterval: 60 * 1000,
    },
  },
   {
      name: storagePluginIds.encryption,
      type: PLUGIN_NAMES.ENCRYPTION,
      enabled: true,
      order: 2,
      initializeOnStartup: true,
    },
     {
      name: storagePluginIds.analytics,
      type: PLUGIN_NAMES.ANALYTICS,
      enabled: true,
      order: 4,
      initializeOnStartup: true,
    },
];

// ============================================================
// 3. COMPLETE STORAGE CONFIGURATION
// ============================================================

export const storageConfiguration: StorageConfig = {
  platform: 'mobile',
  debug: true,

  defaultNamespace: 'hrms',
  defaultProvider: 'hrms-preferences',

  providers: providerConfiguration,
  plugins: pluginConfiguration,
};