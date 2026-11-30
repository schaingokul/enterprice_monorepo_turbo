/**
 * Contract for a single storage schema migration.
 */
export interface IMigration {
  /**
   * Unique target schema version of this migration.
   */
  readonly version: number;

  /**
   * Check whether this migration should run
   * for the supplied current schema version.
   */
  isMigrationRequired(currentVersion: number): boolean;

  /**
   * Execute the migration.
   */
  migrate(currentVersion: number): Promise<void>;

  /**
   * Reverse this migration when rollback is supported.
   */
  rollback?(currentVersion: number): Promise<void>;
}