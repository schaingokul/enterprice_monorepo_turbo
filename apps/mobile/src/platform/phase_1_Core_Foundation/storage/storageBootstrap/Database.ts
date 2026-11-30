// apps/mobile/src/hrms_app/storage/database/Database.ts
import type { NitroSQLiteConnection } from 'react-native-nitro-sqlite';

import { SQLiteDatabase } from '../providers/mobile/sqlite/SQLiteDatabase';

import { databaseConfig } from './DatabaseConfig';

export class Database {
  private static connection: NitroSQLiteConnection | null = null;

  private constructor() {}

  /**
   * Initialize the application database.
   */
  static initialize(): NitroSQLiteConnection {
    if (this.connection) {
      return this.connection;
    }

    this.connection = SQLiteDatabase.open(databaseConfig);

    return this.connection;
  }

  /**
   * Get the initialized database connection.
   */
  static getConnection(): NitroSQLiteConnection {
    if (!this.connection) {
      throw new Error(
        'Application database has not been initialized.',
      );
    }

    return this.connection;
  }

  /**
   * Check database initialization status.
   */
  static isInitialized(): boolean {
    return this.connection !== null;
  }

  /**
   * Close the application database.
   */
  static close(): void {
    if (!this.connection) {
      return;
    }

    SQLiteDatabase.close(databaseConfig);
    this.connection = null;
  }
}
