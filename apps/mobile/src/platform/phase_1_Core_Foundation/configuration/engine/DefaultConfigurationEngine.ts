import {
  ConfigurationEngine,
} from './ConfigurationEngine';

import {
  ConfigurationKey,
} from '../models/ConfigurationKey';

export class DefaultConfigurationEngine
  implements ConfigurationEngine {

  readonly name = 'ConfigurationEngine';

  private readonly configurations =
    new Map<ConfigurationKey, unknown>();

  async initialize(): Promise<void> {
    console.log(
      '[ConfigurationEngine] Initializing',
    );

    console.log(
      '[ConfigurationEngine] Initialized',
    );
  }

  set<T>(
    key: ConfigurationKey,
    value: T,
  ): void {

    this.configurations.set(
      key,
      value,
    );

    console.log(
      `[ConfigurationEngine] Configuration set: ${String(key)}`,
    );
  }

  get<T>(
    key: ConfigurationKey,
  ): T {

    if (!this.configurations.has(key)) {
      throw new Error(
        `[ConfigurationEngine] Configuration not found: ${String(key)}`,
      );
    }

    return this.configurations.get(key) as T;
  }

  has(
    key: ConfigurationKey,
  ): boolean {

    return this.configurations.has(key);
  }

  remove(
    key: ConfigurationKey,
  ): void {

    this.configurations.delete(key);
  }

  clear(): void {

    this.configurations.clear();
  }

  async dispose(): Promise<void> {

    console.log(
      '[ConfigurationEngine] Disposing',
    );

    this.configurations.clear();

    console.log(
      '[ConfigurationEngine] Disposed',
    );
  }
}