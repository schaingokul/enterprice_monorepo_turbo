
import type { ProviderConfig, Platform } from '../foundation';
import type { ProviderFactoryOptions } from './ProviderFactory';
import { StorageProviderType } from './ProviderFactory';

export class ProviderConfigMapper {
  public static map(
    config: ProviderConfig,
    platform: Platform,
  ): ProviderFactoryOptions {
    this.validateCommonConfig(config);

    switch (config.type) {
      case StorageProviderType.MMKV:
        return this.mapMMKV(config, platform);

      case StorageProviderType.ASYNC_STORAGE:
        return this.mapAsyncStorage(config, platform);

      case StorageProviderType.SECURE_STORAGE:
        return this.mapSecureStorage(config, platform);

      case StorageProviderType.SQLITE:
        return this.mapSQLite(config, platform);

      default:
        throw new Error(
          `Unsupported storage provider type: ${String(config.type)}`,
        );
    }
  }

  private static validateCommonConfig(config: ProviderConfig): void {
    if (
      typeof config.name !== 'string' ||
      config.name.trim().length === 0
    ) {
      throw new Error('Provider name must be a non-empty string.');
    }

    if (config.enabled === false) {
      throw new Error(
        `Provider "${config.name}" is disabled and cannot be mapped.`,
      );
    }

    if (
      config.priority !== undefined &&
      (!Number.isFinite(config.priority) || config.priority < 0)
    ) {
      throw new Error(
        `Provider "${config.name}" has an invalid priority.`,
      );
    }
  }

  private static getConfigObject(
    config: ProviderConfig,
  ): Record<string, unknown> {
    const providerConfig = config.config;

    if (
      providerConfig === undefined ||
      providerConfig === null
    ) {
      return {};
    }

    if (
      typeof providerConfig !== 'object' ||
      Array.isArray(providerConfig)
    ) {
      throw new Error(
        `Configuration for provider "${config.name}" must be an object.`,
      );
    }

    return providerConfig as Record<string, unknown>;
  }

  private static getNestedConfig(
    config: ProviderConfig,
    property: string,
  ): Record<string, unknown> {
    const rootConfig = this.getConfigObject(config);
    const nestedConfig = rootConfig[property];

    if (
      nestedConfig === undefined ||
      nestedConfig === null
    ) {
      return {};
    }

    if (
      typeof nestedConfig !== 'object' ||
      Array.isArray(nestedConfig)
    ) {
      throw new Error(
        `The "${property}" configuration for provider "${config.name}" must be an object.`,
      );
    }

    return nestedConfig as Record<string, unknown>;
  }

  private static validateOptionalString(
    value: unknown,
    property: string,
    providerName: string,
  ): void {
    if (
      value !== undefined &&
      (typeof value !== 'string' || value.trim().length === 0)
    ) {
      throw new Error(
        `"${property}" must be a non-empty string in provider "${providerName}".`,
      );
    }
  }

  private static mapMMKV(
    config: ProviderConfig,
    platform: Platform,
  ): ProviderFactoryOptions {
    const mmkvConfig = this.getNestedConfig(config, 'mmkv');

    if (
      mmkvConfig.readOnly !== undefined &&
      typeof mmkvConfig.readOnly !== 'boolean'
    ) {
      throw new Error(
        `"readOnly" must be a boolean in provider "${config.name}".`,
      );
    }

    return {
      name: config.name,
      type: StorageProviderType.MMKV,
      platform,
      enabled: config.enabled,
      config: {
        mmkv: mmkvConfig,
      },
    };
  }

  private static mapAsyncStorage(
    config: ProviderConfig,
    platform: Platform,
  ): ProviderFactoryOptions {
    const asyncStorageConfig = this.getNestedConfig(
      config,
      'asyncStorage',
    );

    this.validateOptionalString(
      asyncStorageConfig.id,
      'id',
      config.name,
    );

    this.validateOptionalString(
      asyncStorageConfig.prefix,
      'prefix',
      config.name,
    );

    return {
      name: config.name,
      type: StorageProviderType.ASYNC_STORAGE,
      platform,
      enabled: config.enabled,
      config: {
        asyncStorage: asyncStorageConfig,
      },
    };
  }

  private static mapSecureStorage(
    config: ProviderConfig,
    platform: Platform,
  ): ProviderFactoryOptions {
    const secureConfig = this.getConfigObject(config);

    this.validateOptionalString(
      secureConfig.service,
      'service',
      config.name,
    );

    this.validateOptionalString(
      secureConfig.prefix,
      'prefix',
      config.name,
    );

    return {
      name: config.name,
      type: StorageProviderType.SECURE_STORAGE,
      platform,
      enabled: config.enabled,
      config: secureConfig,
    };
  }

  private static mapSQLite(
    config: ProviderConfig,
    platform: Platform,
  ): ProviderFactoryOptions {
    const sqliteConfig = this.getConfigObject(config);

    this.validateOptionalString(
      sqliteConfig.name,
      'name',
      config.name,
    );

    this.validateOptionalString(
      sqliteConfig.location,
      'location',
      config.name,
    );

    return {
      name: config.name,
      type: StorageProviderType.SQLITE,
      platform,
      enabled: config.enabled,
      config: sqliteConfig,
    };
  }
}
