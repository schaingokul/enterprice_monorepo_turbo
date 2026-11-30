
import type { StorageContext } from '../core/StorageContext';
import type { StorageConfig } from '../foundation/config/StorageConfig';
import type { ProviderConfig } from '../foundation/config/ProviderConfig';
import type { PluginConfig } from '../foundation/config/PluginConfig';
import type {
  ContextPluginPolicy,
  StorageContextPolicy,
} from '../foundation/types/StorageContextPolicy';

export interface ResolvedStoragePolicy {
  readonly provider: ProviderConfig;
  readonly plugins: readonly PluginConfig[];
}

export class ContextPolicyResolver {
  constructor(private readonly config: StorageConfig) {}

  resolve(context: StorageContext): ResolvedStoragePolicy {
    const policy = context.getPolicy();

    const provider = this.resolveProvider(policy);
    const plugins = this.resolvePlugins(policy);

    return Object.freeze({
      provider,
      plugins: Object.freeze(plugins),
    });
  }

  private resolveProvider(
    policy?: StorageContextPolicy,
  ): ProviderConfig {
    const providerId =
      policy?.provider.primary ?? this.config.defaultProvider;

    if (!providerId) {
      throw new Error(
        'No provider specified in context policy or storage configuration.',
      );
    }

    const provider = this.config.providers?.find(
      item => item.name === providerId,
    );

    if (!provider || provider.enabled === false) {
      throw new Error(
        `Provider "${providerId}" is not registered or is disabled.`,
      );
    }

    if (
      policy?.provider.requireSecure &&
      provider.type !== 'secure-storage'
    ) {
      throw new Error(
        `Provider "${providerId}" does not satisfy the secure-storage requirement.`,
      );
    }

    return provider;
  }

  private resolvePlugins(
    policy?: StorageContextPolicy,
  ): PluginConfig[] {
    const contextPlugins = policy?.plugins ?? [];

    const resolved = contextPlugins
      .filter((item: ContextPluginPolicy) => item.enabled)
      .map(item => {
        const plugin = this.config.plugins?.find(
          configured => configured.name === item.name,
        );

        if (!plugin || plugin.enabled === false) {
          throw new Error(
            `Plugin "${item.name}" is not registered or is disabled.`,
          );
        }

        return {
          ...plugin,
          order: item.order ?? plugin.order ?? 100,
        };
      });

    return resolved.sort(
      (first, second) =>
        (first.order ?? 100) - (second.order ?? 100),
    );
  }
}
