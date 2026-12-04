
import { PluginType } from '../foundation/types/PluginType';

import type {
  IStoragePlugin,
  IStorageProvider,
} from '../foundation/interfaces';

import type { StorageNamespace } from '../foundation/types';

import type { PluginConfig } from '../foundation/config/PluginConfig';
import type { PluginRuntimeDependencies } from '../foundation/config/PluginRuntimeDependencies';

import { CachePlugin } from './cache';
import type { CacheConfigOverrides } from './cache/CacheConfig';

import { TTLPlugin } from './ttl';
import type { TTLConfigOverrides } from './ttl/TTLConfig';

import { EncryptionPlugin } from './encryption';
import { AnalyticsPlugin } from './analytics';
import { SyncPlugin } from './sync';

export class PluginFactory {
  static async create(
    pluginConfig: PluginConfig,
    dependencies: PluginRuntimeDependencies,
  ): Promise<IStoragePlugin> {
    const { type, name, config } = pluginConfig;

    if (
      typeof name !== 'string' ||
      name.trim().length === 0 ||
      name.trim() !== name
    ) {
      throw new Error(
        'Plugin instance name must be a non-empty string without surrounding whitespace.',
      );
    }

    switch (type) {
      case PluginType.CACHE: {
        const cacheConfig = config as CacheConfigOverrides | undefined;

        let provider: IStorageProvider | undefined;
        let namespace: StorageNamespace | undefined;

        // const persistentConfig = cacheConfig?.persistent;

        // if (persistentConfig?.enabled) {
        //   if (!persistentConfig.provider) {
        //     throw new Error(
        //       `Cache plugin "${name}" requires a persistent provider.`,
        //     );
        //   }

        //   provider = dependencies.getProvider(
        //     persistentConfig.provider,
        //   );

        //   // Namespace resolution should follow your existing
        //   // StorageNamespace architecture.
        // }

          const requiresPersistentCache =
            cacheConfig?.enabled !== false &&
            (cacheConfig?.strategy === 'persistent' ||
              cacheConfig?.strategy === 'two-level');

          if (requiresPersistentCache) {
            const persistentConfig = cacheConfig?.persistent

              if (!persistentConfig?.provider) {
                throw new Error(
                  `Cache plugin "${name}" requires a persistent provider.`,
                );
              }

              if (!persistentConfig?.context) {
                throw new Error(
                  `Cache plugin "${name}" requires a storage context.`,
                );
              }

            provider = dependencies.getProvider(persistentConfig.provider);
            namespace = dependencies.getNamespace(persistentConfig.context);

            // Resolve namespace using your existing StorageNamespace architecture.
          }

        return new CachePlugin({
          name,
          config: cacheConfig,
          provider,
          namespace,
        });
      }

      case PluginType.TTL:
        return new TTLPlugin({
          name,
          config: config as TTLConfigOverrides | undefined,
        });

      case PluginType.ENCRYPTION: {
        const secretKey = await dependencies.getSecret(name);

        if (
          typeof secretKey !== 'string' ||
          secretKey.trim().length === 0
        ) {
          throw new Error(
            `Encryption plugin "${name}" requires a valid secret key.`,
          );
        }

        return new EncryptionPlugin({
          name,
          secretKey,
        });
      }

      case PluginType.ANALYTICS:
        return new AnalyticsPlugin({ name, dependencies });

      case PluginType.SYNC:
        return new SyncPlugin({ name ,  dependencies,});

      default:
        throw new Error(
          `Unsupported plugin type: ${String(type)}`,
        );
    }
  }
}



// import { PluginType } from '../foundation/types/PluginType';

// import type {
//   IStoragePlugin,
//   IStorageProvider,
// } from '../foundation/interfaces';

// import type { StorageNamespace } from '../foundation/types';

// import { CachePlugin } from './cache';
// import type { CacheConfigOverrides } from './cache/CacheConfig';

// import { TTLPlugin } from './ttl';
// import type { TTLConfigOverrides } from './ttl/TTLConfig';

// import { EncryptionPlugin } from './encryption';
// import { AnalyticsPlugin } from './analytics';
// import { SyncPlugin } from './sync';

// interface BasePluginFactoryOptions {
//   readonly name: string;
// }

// export type PluginFactoryOptions =
//   | (BasePluginFactoryOptions & {
//       readonly type: typeof PluginType.CACHE;
//       readonly config?: CacheConfigOverrides;
//       readonly provider?: IStorageProvider;
//       readonly namespace?: StorageNamespace;
//     })
//   | (BasePluginFactoryOptions & {
//       readonly type: typeof PluginType.TTL;
//       readonly config?: TTLConfigOverrides;
//     })
//   | (BasePluginFactoryOptions & {
//       readonly type: typeof PluginType.ENCRYPTION;
//       readonly secretKey: string;
//     })
//   | (BasePluginFactoryOptions & {
//       readonly type: typeof PluginType.ANALYTICS;
//     })
//   | (BasePluginFactoryOptions & {
//       readonly type: typeof PluginType.SYNC;
//     });

// export class PluginFactory {
//   static create(options: PluginFactoryOptions): IStoragePlugin {
//     const { type, name } = options;

//     if (
//       typeof name !== 'string' ||
//       name.trim().length === 0 ||
//       name.trim() !== name
//     ) {
//       throw new Error(
//         'Plugin instance name must be a non-empty string without surrounding whitespace.',
//       );
//     }

//     switch (type) {
//       case PluginType.CACHE: {
//         const hasProvider = options.provider !== undefined;
//         const hasNamespace = options.namespace !== undefined;

//         if (hasProvider !== hasNamespace) {
//           throw new Error(
//             'Cache provider and namespace must be supplied together.',
//           );
//         }

//         return new CachePlugin({
//           name,
//           config: options.config,
//           provider: options.provider,
//           namespace: options.namespace,
//         });
//       }

//       case PluginType.TTL:
//         return new TTLPlugin({
//           name,
//           config: options.config,
//         });

//       case PluginType.ENCRYPTION:
//         if (
//           typeof options.secretKey !== 'string' ||
//           options.secretKey.trim().length === 0
//         ) {
//           throw new Error(
//             'Encryption plugin requires a non-empty secret key.',
//           );
//         }

//         return new EncryptionPlugin({
//           name,
//           secretKey: options.secretKey,
//         });

//       case PluginType.ANALYTICS:
//         return new AnalyticsPlugin({ name });

//       case PluginType.SYNC:
//         return new SyncPlugin({ name });

//       default:
//         throw new Error(
//           `Unsupported plugin type: ${String(type)}`,
//         );
//     }
//   }
// }
