
import type {
  StorageConfig,
  ProviderConfig,
  PluginConfig,
} from '../config';

import { ValidationError } from '../errors';
import { ERROR_CODES } from '../constants';

/**
 * Validates storage SDK configuration.
 */
export class ConfigValidator {
  /**
   * Validate complete storage configuration.
   */
  static validate(config: StorageConfig): boolean {
    if (!config || !config.platform) {
      return false;
    }

    if (
      config.providers &&
      !this.validateProviders(config.providers)
    ) {
      return false;
    }

    if (
      config.plugins &&
      !this.validatePlugins(config.plugins)
    ) {
      return false;
    }

    if (
      config.defaultProvider &&
      !this.hasValidDefaultProvider(config)
    ) {
      return false;
    }

    return true;
  }

  /**
   * Validate and throw an error.
   */
  static ensure(config: StorageConfig): void {
    if (!this.validate(config)) {
      throw new ValidationError(
        'Invalid storage configuration.',
        {
          code: ERROR_CODES.INVALID_CONFIG,
          field: 'storageConfig',
        },
      );
    }
  }

  /**
   * Validate provider configurations.
   */
  static validateProviders(
    providers: readonly ProviderConfig[],
  ): boolean {
    if (!Array.isArray(providers)) {
      return false;
    }

    if (this.hasDuplicateProviders(providers)) {
      return false;
    }

    return providers.every(provider => {
      if (!provider) {
        return false;
      }

      if (
        typeof provider.name !== 'string' ||
        !provider.name.trim()
      ) {
        return false;
      }

      if (
        typeof provider.type !== 'string' ||
        !provider.type.trim()
      ) {
        return false;
      }

      if (
        provider.platform &&
        !['mobile', 'web'].includes(provider.platform)
      ) {
        return false;
      }

      if (
        provider.priority !== undefined &&
        (!Number.isFinite(provider.priority) ||
          provider.priority < 0)
      ) {
        return false;
      }

      return true;
    });
  }

  /**
   * Validate plugin configurations.
   */
  static validatePlugins(
    plugins: readonly PluginConfig[],
  ): boolean {
    if (!Array.isArray(plugins)) {
      return false;
    }

    if (this.hasDuplicatePlugins(plugins)) {
      return false;
    }

    return plugins.every(plugin => {
      if (!plugin) {
        return false;
      }

      if (
        typeof plugin.name !== 'string' ||
        !plugin.name.trim()
      ) {
        return false;
      }

      if (
        typeof plugin.type !== 'string' ||
        !plugin.type.trim()
      ) {
        return false;
      }

      if (
        plugin.order !== undefined &&
        (!Number.isFinite(plugin.order) ||
          plugin.order < 0)
      ) {
        return false;
      }

      return true;
    });
  }

  /**
   * Check duplicate provider instance names.
   */
  static hasDuplicateProviders(
    providers: readonly ProviderConfig[],
  ): boolean {
    const names = providers.map(provider =>
      provider?.name?.trim(),
    );

    return new Set(names).size !== names.length;
  }

  /**
   * Check duplicate plugin instance names.
   */
  static hasDuplicatePlugins(
    plugins: readonly PluginConfig[],
  ): boolean {
    const names = plugins.map(plugin =>
      plugin?.name?.trim(),
    );

    return new Set(names).size !== names.length;
  }

  /**
   * Check whether the configured default provider exists
   * and is enabled.
   */
  private static hasValidDefaultProvider(
    config: StorageConfig,
  ): boolean {
    const providers = config.providers ?? [];

    const defaultProvider = providers.find(
      provider =>
        provider.name === config.defaultProvider,
    );

    if (!defaultProvider) {
      return false;
    }

    if (defaultProvider.enabled === false) {
      return false;
    }

    if (
      defaultProvider.platform &&
      defaultProvider.platform !== config.platform
    ) {
      return false;
    }

    return true;
  }
}
