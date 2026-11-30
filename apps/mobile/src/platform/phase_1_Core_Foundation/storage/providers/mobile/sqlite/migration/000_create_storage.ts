// apps/mobile/src/platform/phase_1_Core_Foundation/storage/providers/mobile/sqlite/migration/000_create_storage.ts
export const migration000CreateStorage = `
  CREATE TABLE IF NOT EXISTS storage (
    tenant_id TEXT NOT NULL,
    namespace TEXT NOT NULL,
    key TEXT NOT NULL,
    value TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL,

    PRIMARY KEY (tenant_id, namespace, key)
  );
`;