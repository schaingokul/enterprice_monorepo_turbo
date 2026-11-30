import { Engine } from '../../../engineRegister/Engine';
import { ConfigurationKey } from '../models/ConfigurationKey';

export interface ConfigurationEngine extends Engine {

  set<T>(
    key: ConfigurationKey,
    value: T,
  ): void;

  get<T>(
    key: ConfigurationKey,
  ): T;

  has(
    key: ConfigurationKey,
  ): boolean;

  remove(
    key: ConfigurationKey,
  ): void;

  clear(): void;
}