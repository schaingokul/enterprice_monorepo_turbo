// apps/mobile/src/platform/phase_1_Core_Foundation/storage/providers/mobile/sqlite/SQLiteConfig.ts
import type { NitroSQLiteConnectionOptions } from 'react-native-nitro-sqlite';

/**
 * SQLite database configuration.
 */
export interface SQLiteConfig extends NitroSQLiteConnectionOptions {
  /**
   * Database file name.
   */
  name: string;

  /**
   * Database location relative to the platform database directory.
   */
  location?: string;
}

/**
 * Default SQLite configuration.
 */
export const defaultSQLiteConfig: SQLiteConfig = {
  name: 'storage.db',
  location: 'default',
};
