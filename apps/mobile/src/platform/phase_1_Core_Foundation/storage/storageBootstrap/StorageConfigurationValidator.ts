
import type { StorageConfig } from '../foundation';
import type { ProviderConfig } from '../foundation';
import type { PluginConfig } from '../foundation';
import type { Platform } from '../foundation'

import { EnvironmentResolver } from '../foundation';
import { StorageContext } from '../core';

// ============================================================
// 1. BOOTSTRAP TYPES
// ============================================================

export interface StorageBootstrapConfiguration {
  readonly environment: EnvironmentResolver;
  readonly configuration: StorageConfig;
  readonly contexts: Readonly<Record<string, StorageContext>>;

  readonly providerSelection: {
    readonly defaultProvider: string;

    readonly routes: readonly {
      readonly context: StorageContext;
      readonly provider: string;
    }[];
  };
}

export interface StorageConfigurationValidationResult {
  readonly valid: boolean;
  readonly errors: readonly string[];
  readonly warnings: readonly string[];
}

// ============================================================
// 2. VALIDATOR
// ============================================================

export class StorageConfigurationValidator {
  private static readonly VALID_PLATFORMS: readonly Platform[] = [
    'mobile',
    'web',
  ];

  static validate(
    bootstrap: StorageBootstrapConfiguration,
  ): StorageConfigurationValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!bootstrap || typeof bootstrap !== 'object') {
      return {
        valid: false,
        errors: ['Bootstrap configuration is required.'],
        warnings,
      };
    }

    this.validateEnvironment(bootstrap.environment, errors);

    this.validateStorageConfiguration(
      bootstrap.configuration,
      errors,
      warnings,
    );

    this.validateContexts(bootstrap.contexts, errors);

    this.validateProviderSelection(
      bootstrap.providerSelection,
      bootstrap.configuration,
      bootstrap.contexts,
      errors,
      warnings,
    );

    return {
      valid: errors.length === 0,
      errors,
      warnings,
    };
  }

  // ==========================================================
  // 3. ENVIRONMENT VALIDATION
  // ==========================================================

  private static validateEnvironment(
    environment: EnvironmentResolver,
    errors: string[],
  ): void {
    if (!(environment instanceof EnvironmentResolver)) {
      errors.push(
        'A valid EnvironmentResolver instance is required.',
      );
      return;
    }

    const config = environment.getConfig();

    if (!config.application?.trim()) {
      errors.push('Environment application name is required.');
    }

    if (!config.environment) {
      errors.push('Environment value is required.');
    }

    if (
      config.tenant !== undefined &&
      !config.tenant.trim()
    ) {
      errors.push('Environment tenant cannot be empty.');
    }
  }

  // ==========================================================
  // 4. STORAGE CONFIGURATION VALIDATION
  // ==========================================================

  private static validateStorageConfiguration(
    configuration: StorageConfig,
    errors: string[],
    warnings: string[],
  ): void {
    if (!configuration || typeof configuration !== 'object') {
      errors.push('Storage configuration is required.');
      return;
    }

    if (
      !this.VALID_PLATFORMS.includes(configuration.platform)
    ) {
      errors.push(
        `Invalid storage platform: ${String(configuration.platform)}.`,
      );
    }

    if (
      configuration.debug !== undefined &&
      typeof configuration.debug !== 'boolean'
    ) {
      errors.push('Storage debug must be a boolean.');
    }

    if (
      configuration.defaultNamespace !== undefined &&
      !configuration.defaultNamespace.trim()
    ) {
      errors.push('Default namespace cannot be empty.');
    }

    if (
      configuration.defaultProvider !== undefined &&
      !configuration.defaultProvider.trim()
    ) {
      errors.push('Default provider cannot be empty.');
    }

    this.validateProviders(
      configuration.providers ?? [],
      configuration.defaultProvider,
      errors,
      warnings,
    );

    this.validatePlugins(
      configuration.plugins ?? [],
      errors,
      warnings,
    );
  }

  // ==========================================================
  // 5. PROVIDER VALIDATION
  // ==========================================================

  private static validateProviders(
    providers: readonly ProviderConfig[],
    defaultProvider: string | undefined,
    errors: string[],
    warnings: string[],
  ): void {
    if (!Array.isArray(providers)) {
      errors.push('Providers must be an array.');
      return;
    }

    const providerNames = new Set<string>();
    const enabledProviders = new Set<string>();

    providers.forEach((provider, index) => {
      if (!provider || typeof provider !== 'object') {
        errors.push(`Provider at index ${index} is invalid.`);
        return;
      }

      const providerName = provider.name?.trim();

      if (!providerName) {
        errors.push(
          `Provider at index ${index} must have a name.`,
        );
        return;
      }

      if (providerNames.has(providerName)) {
        errors.push(
          `Duplicate provider name: "${providerName}".`,
        );
      }

      providerNames.add(providerName);

      if (!provider.type || typeof provider.type !== 'string') {
        errors.push(
          `Provider "${providerName}" must have a valid type.`,
        );
      }

      if (
        provider.enabled !== undefined &&
        typeof provider.enabled !== 'boolean'
      ) {
        errors.push(
          `Provider "${providerName}" enabled must be a boolean.`,
        );
      }

      if (
        provider.priority !== undefined &&
        (!Number.isFinite(provider.priority) ||
          provider.priority < 0)
      ) {
        errors.push(
          `Provider "${providerName}" has an invalid priority.`,
        );
      }

      if (
        provider.platform !== undefined &&
        !this.VALID_PLATFORMS.includes(provider.platform)
      ) {
        errors.push(
          `Provider "${providerName}" has an invalid platform.`,
        );
      }

      if (
        provider.config !== undefined &&
        (
          typeof provider.config !== 'object' ||
          provider.config === null ||
          Array.isArray(provider.config)
        )
      ) {
        errors.push(
          `Provider "${providerName}" config must be an object.`,
        );
      }

      if (provider.enabled !== false) {
        enabledProviders.add(providerName);
      }
    });

    if (enabledProviders.size === 0) {
      errors.push('At least one provider must be enabled.');
    }

    if (
      defaultProvider &&
      !enabledProviders.has(defaultProvider)
    ) {
      errors.push(
        `Default provider "${defaultProvider}" is not configured as an enabled provider.`,
      );
    }

    if (!defaultProvider) {
      warnings.push(
        'No default provider is configured.',
      );
    }
  }

  // ==========================================================
  // 6. PLUGIN VALIDATION
  // ==========================================================

  private static validatePlugins(
    plugins: readonly PluginConfig[],
    errors: string[],
    warnings: string[],
  ): void {
    if (!Array.isArray(plugins)) {
      errors.push('Plugins must be an array.');
      return;
    }

    const pluginNames = new Set<string>();

    plugins.forEach((plugin, index) => {
      if (!plugin || typeof plugin !== 'object') {
        errors.push(`Plugin at index ${index} is invalid.`);
        return;
      }

      const pluginName = plugin.name?.trim();

      if (!pluginName) {
        errors.push(
          `Plugin at index ${index} must have a name.`,
        );
        return;
      }

      if (pluginNames.has(pluginName)) {
        errors.push(
          `Duplicate plugin name: "${pluginName}".`,
        );
      }

      pluginNames.add(pluginName);

      if (!plugin.type || typeof plugin.type !== 'string') {
        errors.push(
          `Plugin "${pluginName}" must have a valid type.`,
        );
      }

      if (
        plugin.enabled !== undefined &&
        typeof plugin.enabled !== 'boolean'
      ) {
        errors.push(
          `Plugin "${pluginName}" enabled must be a boolean.`,
        );
      }

      if (
        plugin.order !== undefined &&
        (!Number.isFinite(plugin.order) || plugin.order < 0)
      ) {
        errors.push(
          `Plugin "${pluginName}" has an invalid order.`,
        );
      }

      if (
        plugin.initializeOnStartup !== undefined &&
        typeof plugin.initializeOnStartup !== 'boolean'
      ) {
        errors.push(
          `Plugin "${pluginName}" initializeOnStartup must be a boolean.`,
        );
      }

      if (
        plugin.config !== undefined &&
        (
          typeof plugin.config !== 'object' ||
          plugin.config === null ||
          Array.isArray(plugin.config)
        )
      ) {
        errors.push(
          `Plugin "${pluginName}" config must be an object.`,
        );
      }

      if (plugin.enabled === false) {
        warnings.push(
          `Plugin "${pluginName}" is disabled.`,
        );
      }
    });
  }

  // ==========================================================
  // 7. STORAGE CONTEXT VALIDATION
  // ==========================================================

  private static validateContexts(
    contexts: Readonly<Record<string, StorageContext>>,
    errors: string[],
  ): void {
    if (!contexts || typeof contexts !== 'object') {
      errors.push('Storage contexts are required.');
      return;
    }

    const contextEntries = Object.entries(contexts);

    if (contextEntries.length === 0) {
      errors.push('At least one storage context is required.');
      return;
    }

    contextEntries.forEach(([contextName, context]) => {
      if (!(context instanceof StorageContext)) {
        errors.push(
          `Context "${contextName}" must be a StorageContext instance.`,
        );
        return;
      }

      if (!context.getApplication()?.trim()) {
        errors.push(
          `Context "${contextName}" has no application name.`,
        );
      }

      if (!context.getNamespace()) {
        errors.push(
          `Context "${contextName}" has no namespace.`,
        );
      }

      if (!context.getEnvironment()) {
        errors.push(
          `Context "${contextName}" has no environment.`,
        );
      }
    });
  }

  // ==========================================================
  // 8. PROVIDER ROUTING VALIDATION
  // ==========================================================

  private static validateProviderSelection(
    providerSelection: StorageBootstrapConfiguration['providerSelection'],
    configuration: StorageConfig,
    contexts: Readonly<Record<string, StorageContext>>,
    errors: string[],
    warnings: string[],
  ): void {
    if (
      !providerSelection ||
      typeof providerSelection !== 'object'
    ) {
      errors.push('Provider selection configuration is required.');
      return;
    }

    const defaultProvider = providerSelection.defaultProvider;

    if (!defaultProvider?.trim()) {
      errors.push('Provider selection default provider is required.');
    }

    // const enabledProviders = new Set(
    //   (configuration.providers ?? [])
    //     .filter(provider => provider?.enabled !== false)
    //     .map(provider => provider?.name),
    // );

    const configuredProviders = configuration.providers ?? [];

      const enabledProviders = new Set(
        configuredProviders
          .filter(
            provider =>
              provider &&
              typeof provider.name === 'string' &&
              provider.enabled !== false,
          )
          .map(provider => provider.name),
      );

    if (
      defaultProvider &&
      !enabledProviders.has(defaultProvider)
    ) {
      errors.push(
        `Provider selection references unavailable default provider "${defaultProvider}".`,
      );
    }

    if (!Array.isArray(providerSelection.routes)) {
      errors.push('Provider routes must be an array.');
      return;
    }

    const registeredContexts = new Set(
      Object.values(contexts ?? {}),
    );

    const routedContexts = new Set<StorageContext>();

    providerSelection.routes.forEach((route, index) => {
      if (!route || typeof route !== 'object') {
        errors.push(`Route at index ${index} is invalid.`);
        return;
      }

      if (!registeredContexts.has(route.context)) {
        errors.push(
          `Route at index ${index} references an unregistered storage context.`,
        );
      }

      if (!route.provider?.trim()) {
        errors.push(
          `Route at index ${index} must specify a provider.`,
        );
        return;
      }

      if (!enabledProviders.has(route.provider)) {
        errors.push(
          `Route at index ${index} references unavailable provider "${route.provider}".`,
        );
      }

      if (routedContexts.has(route.context)) {
        errors.push(
          `Duplicate provider route found at index ${index}.`,
        );
      }

      routedContexts.add(route.context);
    });

    if (providerSelection.routes.length === 0) {
      warnings.push('No explicit provider routes are configured.');
    }
  }
}
