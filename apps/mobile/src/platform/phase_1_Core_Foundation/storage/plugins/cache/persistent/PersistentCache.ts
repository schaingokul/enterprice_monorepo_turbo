
import type { StorageValue } from '../../../foundation/types';

import type { PersistentCacheAdapter } from './PersistentCacheAdapter';

interface PersistentCacheEntry<T extends StorageValue> {
  readonly [key: string]: StorageValue | undefined;

  readonly value: T;
  readonly createdAt: number;
  readonly expiresAt: number | null;
}

export interface PersistentCacheResult<T extends StorageValue> {
  readonly value: T;
  readonly expiresAt: number | null;
}

export class PersistentCache {
  private readonly adapter: PersistentCacheAdapter;
  private readonly defaultTTL: number;

  constructor(
    adapter: PersistentCacheAdapter,
    defaultTTL: number,
  ) {
    this.validateTTL(defaultTTL);

    this.adapter = adapter;
    this.defaultTTL = defaultTTL;
  }

  getDefaultTTL(): number {
    return this.defaultTTL;
  }

  async set<T extends StorageValue>(
    key: string,
    value: T,
    ttl: number = this.defaultTTL,
  ): Promise<void> {
    this.validateTTL(ttl);

    const now = Date.now();

    const entry: PersistentCacheEntry<T> = {
      value,
      createdAt: now,
      expiresAt: ttl > 0 ? now + ttl : null,
    };

    await this.adapter.set(key, entry);
  }

  async getEntry<T extends StorageValue>(
    key: string,
  ): Promise<PersistentCacheResult<T> | null> {
    const entry =
      await this.adapter.get<PersistentCacheEntry<T>>(key);

    if (entry === null) {
      return null;
    }

    if (!this.isValidEntry<T>(entry)) {
      await this.adapter.delete(key);
      return null;
    }

    const now = Date.now();

    if (
      entry.expiresAt !== null &&
      now >= entry.expiresAt
    ) {
      await this.adapter.delete(key);
      return null;
    }

    return {
      value: entry.value,
      expiresAt: entry.expiresAt,
    };
  }

  async get<T extends StorageValue>(
    key: string,
  ): Promise<T | null> {
    const entry = await this.getEntry<T>(key);

    return entry === null ? null : entry.value;
  }

  async has(key: string): Promise<boolean> {
    return (await this.getEntry(key)) !== null;
  }

  async delete(key: string): Promise<void> {
    await this.adapter.delete(key);
  }

  async clear(): Promise<void> {
    await this.adapter.clear();
  }

  private validateTTL(ttl: number): void {
    if (!Number.isFinite(ttl) || ttl < 0) {
      throw new Error(
        'Cache TTL must be a finite, non-negative number.',
      );
    }
  }

  private isValidEntry<T extends StorageValue>(
    entry: unknown,
  ): entry is PersistentCacheEntry<T> {
    if (
      entry === null ||
      typeof entry !== 'object' ||
      Array.isArray(entry)
    ) {
      return false;
    }

    const candidate = entry as Record<string, unknown>;

    const hasValue = Object.prototype.hasOwnProperty.call(
      candidate,
      'value',
    );

    const hasValidCreatedAt =
      typeof candidate.createdAt === 'number' &&
      Number.isFinite(candidate.createdAt);

    const hasValidExpiresAt =
      candidate.expiresAt === null ||
      (
        typeof candidate.expiresAt === 'number' &&
        Number.isFinite(candidate.expiresAt)
      );

    const hasValidExpiryOrder =
      candidate.expiresAt === null ||
      (
        typeof candidate.expiresAt === 'number' &&
        typeof candidate.createdAt === 'number' &&
        candidate.expiresAt >= candidate.createdAt
      );

    return (
      hasValue &&
      hasValidCreatedAt &&
      hasValidExpiresAt &&
      hasValidExpiryOrder
    );
  }
}
