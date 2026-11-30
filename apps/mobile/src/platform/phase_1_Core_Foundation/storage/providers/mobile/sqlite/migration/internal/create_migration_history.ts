export const createMigrationHistory = `
  CREATE TABLE IF NOT EXISTS storage_sdk_migrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    tenant_id TEXT NOT NULL,

    migration_name TEXT NOT NULL,

    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL,
    executed_at INTEGER NOT NULL,

    UNIQUE (tenant_id, migration_name)
  );
`;