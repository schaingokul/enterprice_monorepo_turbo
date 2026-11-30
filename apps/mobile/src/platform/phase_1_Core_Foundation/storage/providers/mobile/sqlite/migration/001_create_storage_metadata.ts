// apps/mobile/src/platform/phase_1_Core_Foundation/storage/providers/mobile/sqlite/migration/001_create_storage_metadata.ts
export const migration001CreateStorageMetadata = `
CREATE TABLE IF NOT EXISTS storage_metadata (
  tenant_id TEXT NOT NULL,
  namespace TEXT NOT NULL,
  key TEXT NOT NULL,
  metadata TEXT NOT NULL,

  PRIMARY KEY (tenant_id, namespace, key),

  FOREIGN KEY (tenant_id, namespace, key)
    REFERENCES storage (tenant_id, namespace, key)
    ON DELETE CASCADE
);
`;