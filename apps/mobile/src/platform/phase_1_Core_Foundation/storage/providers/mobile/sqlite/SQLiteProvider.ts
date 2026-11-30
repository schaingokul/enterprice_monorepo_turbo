// apps/mobile/src/platform/phase_1_Core_Foundation/storage/providers/mobile/sqlite/SQLiteProvider.ts
import type { NitroSQLiteConnection } from 'react-native-nitro-sqlite';

import {
  createStorageNamespace,
  isStorageNamespace,
  type ProviderOptions,
  type StorageKey,
  type StorageMetadata,
  type StorageNamespace,
  type StorageValue,
} from '../../../foundation';

import { BaseStorageProvider } from '../../BaseStorageProvider';



import {
  defaultSQLiteConfig,
  type SQLiteConfig,
} from './SQLiteConfig';

import { SQLiteDatabase } from './SQLiteDatabase';
import { SQLiteMigration } from './SQLiteMigration';
import { StorageKeyBuilder } from '../../../core/StorageKeyBuilder';

/**
 * SQLite-specific provider configuration.
 */
export interface SQLiteProviderConfig
  extends Record<string, unknown> {
  // readonly namespace?: string;
  readonly database?: Partial<SQLiteConfig>;
}

/**
 * SQLite storage provider.
 */
export class SQLiteProvider extends BaseStorageProvider {
  private db!: NitroSQLiteConnection;

  private config!: SQLiteConfig;

  // private namespace: StorageNamespace;

  constructor(
    options: ProviderOptions<SQLiteProviderConfig>,
  ) {
    super(options);

    // this.namespace = createStorageNamespace(
    //   options.config?.namespace ?? 'default',
    // );
  }

  /**
   * Initialize SQLite provider.
   */
  protected async onInitialize(
    options: ProviderOptions,
  ): Promise<void> {
    const providerConfig =
      options.config as SQLiteProviderConfig | undefined;

    // this.namespace = createStorageNamespace(
    //   providerConfig?.namespace ?? 'default',
    // );

    this.config = {
      ...defaultSQLiteConfig,
      ...providerConfig?.database,
      name:
        providerConfig?.database?.name ??
        options.name ??
        defaultSQLiteConfig.name,
    };

    this.db = SQLiteDatabase.open(this.config);

    try {
      await SQLiteMigration.migrate(this.db);
    } catch (error) {
      SQLiteDatabase.close(this.config);
      throw error;
    }
  }

  /**
   * Store a value.
   */
  protected async onSet<T extends StorageValue>(
    key: StorageKey,
    value: T,
  ): Promise<void> {
    const parsed = this.parseStorageKey(key);
    const serialized = JSON.stringify(value);

    if (serialized === undefined) {
      throw new Error(
        'Value could not be serialized.',
      );
    }

    const now = Date.now();

    const existingMetadata =
      await this.readMetadata(key);

    const preserveExpiry =
      existingMetadata?.expiresAt !== undefined &&
      existingMetadata.expiresAt > now;

    const metadata: StorageMetadata = {
      provider: this.providerOptions.type,
      namespace: parsed.namespace,
      createdAt:
        existingMetadata?.createdAt ?? now,
      updatedAt: now,
      version:
        existingMetadata?.version ?? '1',
      ...(preserveExpiry
        ? { expiresAt: existingMetadata.expiresAt }
        : {}),
    };

        await this.db.transaction(async tx => {
        await tx.executeAsync(
          `INSERT OR REPLACE INTO storage
            (tenant_id, namespace, key, value, created_at, updated_at)
          VALUES (?, ?, ?, ?, ?, ?);`,
          [
            parsed.tenantId,
            parsed.namespace,
            parsed.logicalKey,
            serialized,
            metadata.createdAt,
            metadata.updatedAt,
          ],
        );

        await tx.executeAsync(
          `INSERT OR REPLACE INTO storage_metadata
            (tenant_id, namespace, key, metadata)
          VALUES (?, ?, ?, ?);`,
          [
            parsed.tenantId,
            parsed.namespace,
            parsed.logicalKey,
            JSON.stringify(metadata),
          ],
        );
    });
  }

  /**
   * Retrieve a value.
   */
    protected async onGet<T extends StorageValue>(
      key: StorageKey,
    ): Promise<T | null> {
      const parsed = this.parseStorageKey(key);

      const result = await this.db.executeAsync(
        `SELECT value FROM storage
        WHERE tenant_id = ?
          AND namespace = ?
          AND key = ?;`,
        [
          parsed.tenantId,
          parsed.namespace,
          parsed.logicalKey,
      ],
    );

    if (result.rows.length === 0) {
      return null;
    }

    const metadata = await this.readMetadata(key);

    if (this.isExpired(metadata)) {
      await this.removeEntry(key);
      return null;
    }

    const row = result.rows.item(0);

    if (!row || typeof row.value !== 'string') {
      return null;
    }

    return JSON.parse(row.value) as T;
  }

  /**
   * Check whether a key exists.
   */
  protected async onHas(key: StorageKey): Promise<boolean> {
    const parsed = this.parseStorageKey(key);

    const result = await this.db.executeAsync(
      `SELECT key FROM storage
      WHERE tenant_id = ?
        AND namespace = ?
        AND key = ?;`,
      [
        parsed.tenantId,
        parsed.namespace,
        parsed.logicalKey,
      ],
    );

    if (result.rows.length === 0) {
      return false;
    }

    const metadata = await this.readMetadata(key);

    if (this.isExpired(metadata)) {
      await this.removeEntry(key);
      return false;
    }

    return true;
  }

  /**
   * Delete a key.
   */
  protected async onDelete(
    key: StorageKey,
  ): Promise<void> {
    await this.removeEntry(key);
  }

  /**
   * Clear all records belonging to a namespace.
   */

  protected async onClear(
    namespace: StorageNamespace,
  ): Promise<void> {
    if (!isStorageNamespace(namespace)) {
      throw new Error('Invalid storage namespace.');
    }

    const segments = namespace.split('/');
    const tenantId = segments[2];

    if (!tenantId || tenantId === '-') {
      throw new Error('A valid tenant ID is required.');
    }

    await this.db.transaction(async tx => {
      await tx.executeAsync(
        `DELETE FROM storage
        WHERE tenant_id = ? AND namespace = ?;`,
        [tenantId, namespace],
      );

      await tx.executeAsync(
        `DELETE FROM storage_metadata
        WHERE tenant_id = ? AND namespace = ?;`,
        [tenantId, namespace],
      );
    });
  }

  /**
   * Return all keys belonging to a namespace.
   */
  protected async onKeys(
  namespace?: StorageNamespace,
): Promise<StorageKey[]> {
  if (!namespace || !isStorageNamespace(namespace)) {
    throw new Error('A valid storage namespace is required.');
  }

  const segments = namespace.split('/');
  const tenantId = segments[2];

  if (!tenantId || tenantId === '-') {
    throw new Error('A valid tenant ID is required.');
  }

  const result = await this.db.executeAsync(
    `
    SELECT key
    FROM storage
    WHERE tenant_id = ?
      AND namespace = ?;
    `,
    [tenantId, namespace],
  );

  const keys: StorageKey[] = [];

  for (let index = 0; index < result.rows.length; index++) {
    const row = result.rows.item(index);

    if (!row || typeof row.key !== 'string') {
      continue;
    }

    const fullyQualifiedKey = StorageKeyBuilder.build(
      namespace,
      row.key,
    );

    if (await this.onHas(fullyQualifiedKey)) {
      keys.push(fullyQualifiedKey);
    }
  }

  return keys;
}

  /**
   * Retrieve metadata for a key.
   */
  protected async onGetMetadata(
    key: StorageKey,
  ): Promise<StorageMetadata | null> {
    const exists = await this.onHas(key);

    if (!exists) {
      return null;
    }

    return this.readMetadata(key);
  }

  /**
   * Close the provider connection.
   */
  protected async onDestroy(): Promise<void> {
    SQLiteDatabase.close(this.config);
  }

  /**
   * Build the physical database key.
   */
  // private toPhysicalKey(key: StorageKey): string {
  //   return `${this.providerOptions.name}::${encodeURIComponent(
  //     this.namespace,
  //   )}::${encodeURIComponent(key)}`;
  // }

  /**
   * Convert a physical key back to a logical key.
   */
  // private fromPhysicalKey(
  //   physicalKey: string,
  // ): StorageKey | null {
  //   const prefix =
  //     `${this.providerOptions.name}::${encodeURIComponent(
  //       this.namespace,
  //     )}::`;

  //   if (!physicalKey.startsWith(prefix)) {
  //     return null;
  //   }

  //   try {
  //     const decoded = decodeURIComponent(
  //       physicalKey.slice(prefix.length),
  //     );

  //     // The provider receives keys created by the SDK.
  //     return decoded as StorageKey;
  //   } catch {
  //     return null;
  //   }
  // }

  /**
   * Read metadata for a key.
   */
    private async readMetadata(
  key: StorageKey,
): Promise<StorageMetadata | null> {
  const parsed = this.parseStorageKey(key);

  const result = await this.db.executeAsync(
    `SELECT metadata FROM storage_metadata
     WHERE tenant_id = ?
       AND namespace = ?
       AND key = ?;`,
    [
      parsed.tenantId,
      parsed.namespace,
      parsed.logicalKey,
    ],
  );

  if (result.rows.length === 0) {
    return null;
  }

  const row = result.rows.item(0);

  if (!row || typeof row.metadata !== 'string') {
    return null;
  }

  return JSON.parse(row.metadata) as StorageMetadata;
}

  /**
   * Check whether metadata has expired.
   */
  private isExpired(
    metadata: StorageMetadata | null,
  ): boolean {
    return (
      metadata?.expiresAt !== undefined &&
      metadata.expiresAt <= Date.now()
    );
  }

  /**
   * Remove both value and metadata.
   */
    private async removeEntry(key: StorageKey): Promise<void> {
  const parsed = this.parseStorageKey(key);

  await this.db.transaction(async tx => {
    await tx.executeAsync(
      `DELETE FROM storage
       WHERE tenant_id = ?
         AND namespace = ?
         AND key = ?;`,
      [
        parsed.tenantId,
        parsed.namespace,
        parsed.logicalKey,
      ],
    );

    await tx.executeAsync(
      `DELETE FROM storage_metadata
       WHERE tenant_id = ?
         AND namespace = ?
         AND key = ?;`,
      [
        parsed.tenantId,
        parsed.namespace,
        parsed.logicalKey,
      ],
    );
  });
}

  private parseStorageKey(key: StorageKey) {
  const parsed = StorageKeyBuilder.parse(key);
  const segments = parsed.namespace.split('/');

  const tenantId = segments[2];

  if (!tenantId || tenantId === '-') {
    throw new Error(
      'SQLiteProvider: A valid tenant ID is required.',
    );
  }

  return {
    namespace: parsed.namespace,
    tenantId,
    logicalKey: parsed.key,
  };
}
}
