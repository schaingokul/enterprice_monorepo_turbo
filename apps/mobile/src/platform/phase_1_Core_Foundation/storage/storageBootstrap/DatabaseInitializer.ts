// apps/mobile/src/hrms_app/storage/database/DatabaseInitializer.ts
import type { NitroSQLiteConnection } from 'react-native-nitro-sqlite';

import { Database } from './Database';


export class DatabaseInitializer {
  private static initializationPromise: Promise<NitroSQLiteConnection> | null =
    null;

  private constructor() {}

  /**
   * Initialize the application database.
   */
  static initialize(): Promise<NitroSQLiteConnection> {
    if (Database.isInitialized()) {
      return Promise.resolve(Database.getConnection());
    }

    if (this.initializationPromise) {
      return this.initializationPromise;
    }

    const operation = Promise.resolve().then(() => {
      const connection = Database.initialize();

      return connection;
    });

    this.initializationPromise = operation;

    void operation.finally(() => {
      if (this.initializationPromise === operation) {
        this.initializationPromise = null;
      }
    }).catch(() => {
      // Prevent an unhandled rejection from the cleanup promise.
      // The original operation still rejects for its caller.
    });

    return operation;
  }

  /**
   * Get the initialized application database.
   */
  static getConnection(): NitroSQLiteConnection {
    return Database.getConnection();
  }

  /**
   * Check initialization status.
   */
  static isInitialized(): boolean {
    return Database.isInitialized();
  }

  /**
   * Close the application database.
   */
  static close(): void {
    if (this.initializationPromise) {
      throw new Error(
        'Cannot close the database while initialization is in progress.',
      );
    }

    Database.close();
  }
}
