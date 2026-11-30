
import type { PluginConfig } from '../foundation/config/PluginConfig';
import type { IStoragePlugin } from '../foundation';
import { PluginRegistry } from '../registry/PluginRegistry';
import type { ResolvedStoragePolicy } from './ContextPolicyResolver';

/**
 * A plugin selected and initialized for a storage context.
 */
export interface ResolvedContextPlugin {
  readonly config: PluginConfig;
  readonly instance: IStoragePlugin;
  readonly order: number;
}

/**
 * Resolves configured plugin instances for a storage context.
 *
 * Responsibilities:
 * 1. Verify plugin registration.
 * 2. Initialize selected plugins when required.
 * 3. Return plugin instances in execution order.
 */
export class ContextPluginResolver {
  constructor(
    private readonly pluginRegistry: PluginRegistry,
  ) {}

  async resolve(
    policy: ResolvedStoragePolicy,
  ): Promise<readonly ResolvedContextPlugin[]> {
    const resolvedPlugins: ResolvedContextPlugin[] = [];
    const processedNames = new Set<string>();

    for (const config of policy.plugins) {
      if (processedNames.has(config.name)) {
        throw new Error(
          `Plugin "${config.name}" is configured more than once for this context.`,
        );
      }

      processedNames.add(config.name);

      const plugin = this.pluginRegistry.get(config.name);

      if (!plugin) {
        throw new Error(
          `Plugin "${config.name}" is not registered.`,
        );
      }

      // Initialize only if it has not already been initialized.
      if (!this.pluginRegistry.isInitialized(config.name)) {
        await this.pluginRegistry.initialize(config.name);
      }

      if (!this.pluginRegistry.isInitialized(config.name)) {
        throw new Error(
          `Plugin "${config.name}" failed to initialize.`,
        );
      }

      resolvedPlugins.push({
        config,
        instance: plugin,
        order: config.order ?? 100,
      });
    }

    resolvedPlugins.sort(
      (first, second) => first.order - second.order,
    );

    return Object.freeze(
      resolvedPlugins.map(plugin =>
        Object.freeze(plugin),
      ),
    );
  }
}
