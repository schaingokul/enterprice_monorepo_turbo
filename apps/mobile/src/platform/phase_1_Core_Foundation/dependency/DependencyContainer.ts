import type {
  DependencyKey,
} from './DependencyKey';

import {
  DependencyError,
} from './DependencyError';

export class DependencyContainer {

  private readonly dependencies =
    new Map<symbol, unknown>();

  register<T>(
    key: DependencyKey<T>,
    dependency: T,
  ): void {

    this.validateKey(key);

    if (this.dependencies.has(key)) {
      throw new DependencyError({
        message:
          'Dependency already registered',
        type: 'ALREADY_REGISTERED',
      });
    }

    this.dependencies.set(
      key,
      dependency,
    );
  }

  resolve<T>(
    key: DependencyKey<T>,
  ): T {

    this.validateKey(key);

    if (!this.dependencies.has(key)) {
      throw new DependencyError({
        message:
          'Dependency not found',
        type: 'NOT_FOUND',
      });
    }

    return this.dependencies.get(
      key,
    ) as T;
  }

  has<T>(
    key: DependencyKey<T>,
  ): boolean {

    this.validateKey(key);

    return this.dependencies.has(key);
  }

  remove<T>(
    key: DependencyKey<T>,
  ): void {

    this.validateKey(key);

    this.dependencies.delete(key);
  }

  clear(): void {
    this.dependencies.clear();
  }

  private validateKey<T>(
    key: DependencyKey<T>,
  ): void {

    if (
      typeof key !== 'string' &&
      typeof key !== 'symbol'
    ) {
      throw new DependencyError({
        message: 'Dependency key must be a string or symbol',
        type: 'INVALID_KEY',
      });
    }
  }
}