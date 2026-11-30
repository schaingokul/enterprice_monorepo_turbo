// apps/mobile/src/platform/phase_1_Core_Foundation/storage/providers/mobile/sqlite/SQLiteDatabase.ts
import {
  NitroSQLite,
  type NitroSQLiteConnection,
} from 'react-native-nitro-sqlite';

import {
  defaultSQLiteConfig,
  type SQLiteConfig,
} from './SQLiteConfig';

interface SQLiteConnectionEntry {
  connection: NitroSQLiteConnection;
  referenceCount: number;
}

/**
 * Manages shared SQLite database connections.
 */
export class SQLiteDatabase {
  private static readonly connections = new Map<
    string,
    SQLiteConnectionEntry
  >();

  /**
   * Creates a unique identifier for a database configuration.
   */
  private static getDatabaseId(config: SQLiteConfig): string {
    return `${config.location ?? 'default'}::${config.name}`;
  }

  /**
   * Opens a database or reuses an existing connection.
   *
   * Each successful call acquires one reference.
   */
  static open(
    config?: Partial<SQLiteConfig>,
  ): NitroSQLiteConnection {
    const options: SQLiteConfig = {
      ...defaultSQLiteConfig,
      ...config,
    };

    const databaseId = this.getDatabaseId(options);
    const existing = this.connections.get(databaseId);

    if (existing) {
      existing.referenceCount += 1;
      return existing.connection;
    }

    const connection = NitroSQLite.open(options);

    this.connections.set(databaseId, {
      connection,
      referenceCount: 1,
    });

    return connection;
  }

  /**
   * Gets an existing database connection.
   */
  static getConnection(
    config?: Partial<SQLiteConfig>,
  ): NitroSQLiteConnection {
    const options: SQLiteConfig = {
      ...defaultSQLiteConfig,
      ...config,
    };

    const databaseId = this.getDatabaseId(options);
    const entry = this.connections.get(databaseId);

    if (!entry) {
      throw new Error(
        `SQLite database "${options.name}" has not been initialized.`,
      );
    }

    return entry.connection;
  }

  /**
   * Checks whether a database connection is open.
   */
  static isOpen(config?: Partial<SQLiteConfig>): boolean {
    const options: SQLiteConfig = {
      ...defaultSQLiteConfig,
      ...config,
    };

    return this.connections.has(this.getDatabaseId(options));
  }

  /**
   * Releases one reference to a database connection.
   *
   * Closes the connection when no providers are using it.
   */
  static close(config?: Partial<SQLiteConfig>): void {
    const options: SQLiteConfig = {
      ...defaultSQLiteConfig,
      ...config,
    };

    const databaseId = this.getDatabaseId(options);
    const entry = this.connections.get(databaseId);

    if (!entry) {
      return;
    }

    entry.referenceCount -= 1;

    if (entry.referenceCount <= 0) {
      entry.connection.close();
      this.connections.delete(databaseId);
    }
  }

  /**
   * Deletes a database file.
   *
   * Deletion is rejected while multiple references exist.
   */
  static delete(config?: Partial<SQLiteConfig>): void {
    const options: SQLiteConfig = {
      ...defaultSQLiteConfig,
      ...config,
    };

    const databaseId = this.getDatabaseId(options);
    const entry = this.connections.get(databaseId);

    if (!entry) {
      throw new Error(
        `SQLite database "${options.name}" is not open.`,
      );
    }

    if (entry.referenceCount > 1) {
      throw new Error(
        `Cannot delete "${options.name}" while other providers are using it.`,
      );
    }

    entry.connection.delete();
    this.connections.delete(databaseId);
  }

  /**
 * Resets the database connection.
 *
 * WARNING: Deletes all existing database data.
 */
static reset(
  config?: Partial<SQLiteConfig>,
): NitroSQLiteConnection {
  const options: SQLiteConfig = {
    ...defaultSQLiteConfig,
    ...config,
  };

  const databaseId = this.getDatabaseId(options);
  const entry = this.connections.get(databaseId);

  if (entry) {
    if (entry.referenceCount > 1) {
      throw new Error(
        `Cannot reset "${options.name}" while other providers are using it.`,
      );
    }

    entry.connection.close();
    this.connections.delete(databaseId);
  }

  const connection = NitroSQLite.open(options);

  this.connections.set(databaseId, {
    connection,
    referenceCount: 1,
  });

  return connection;
}
}
