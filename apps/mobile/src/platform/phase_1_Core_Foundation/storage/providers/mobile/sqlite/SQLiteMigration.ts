// apps/mobile/src/platform/phase_1_Core_Foundation/storage/providers/mobile/sqlite/SQLiteMigration.ts
import type { NitroSQLiteConnection } from 'react-native-nitro-sqlite';
import {
  migrations,
  type SQLiteMigrationDefinition,
} from './migration';

import { createMigrationHistory } from './migration/internal/create_migration_history';

/**
 * Executes SQLite database migrations.
 */
export class SQLiteMigration {
  private static readonly HISTORY_TABLE = 'storage_sdk_migrations';

  /**
   * Creates the migration history table.
   */
  private static async createHistoryTable(
    db: NitroSQLiteConnection,
  ): Promise<void> {
    await db.executeAsync(createMigrationHistory);
  }

  /**
   * Checks whether a migration has already been executed.
   */
  private static async isMigrationExecuted(
      db: NitroSQLiteConnection,
      migrationName: string,
    ): Promise<boolean> {
      const result = await db.executeAsync(
        `
          SELECT migration_name
          FROM ${this.HISTORY_TABLE}
          WHERE migration_name = ?;
        `,
        [migrationName],
      );

      return result.rows.length > 0;
    }

  /**
   * Executes a single migration.
   */
  private static async executeMigration(
    db: NitroSQLiteConnection,
    migration: SQLiteMigrationDefinition,
  ): Promise<void> {
    const timestamp = Date.now();

    await db.transaction(async tx => {
      // Execute migration SQL.
      await tx.executeAsync(migration.sql);

      // Record successful migration execution.
      await tx.executeAsync(
        `
          INSERT INTO ${this.HISTORY_TABLE} (
            migration_name,
            created_at,
            updated_at,
            executed_at
          )
          VALUES (?, ?, ?, ?);
        `,
        [
          migration.table,
          timestamp,
          timestamp,
          timestamp,
        ],
      );
    });
  }

  /**
   * Runs all pending migrations.
   */
  static async migrate(
    db: NitroSQLiteConnection,
  ): Promise<void> {
    console.log('===================================');
    console.log('Running SQLite Migrations');
    console.log('===================================');

    try {
      // STEP 1: Create internal migration history table.
      await this.createHistoryTable(db);

      console.log('Migration history table initialized.');

      // STEP 2: Process registered migrations.
      for (const migration of migrations) {
        const migrationName = migration.table;

        // STEP 3: Check migration execution history.
        const alreadyExecuted = await this.isMigrationExecuted(
          db,
          migrationName,
        );

        if (alreadyExecuted) {
          console.log(
            `Migration already executed: ${migrationName}`,
          );

          continue;
        }

        console.log(
          `Executing migration: ${migrationName}`,
        );

        // STEP 4: Execute and record migration.
        await this.executeMigration(db, migration);

        console.log(
          `Migration completed: ${migrationName}`,
        );
      }

      console.log('===================================');
      console.log('SQLite Migrations Completed');
      console.log('===================================');
    } catch (error) {
      console.error('SQLite Migration Failed:', error);
      throw error;
    }
  }
}
