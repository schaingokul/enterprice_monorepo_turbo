// apps/mobile/src/platform/phase_1_Core_Foundation/storage/providers/mobile/sqlite/migration/index.ts
import { migration000CreateStorage } from './000_create_storage';
import { migration001CreateStorageMetadata } from './001_create_storage_metadata';

export interface SQLiteMigrationDefinition {
  readonly table: string;
  readonly sql: string;
}

export const migrations: readonly SQLiteMigrationDefinition[] = [
  {
    table: 'storage',
    sql: migration000CreateStorage,
  },
  {
    table: 'storage_metadata',
    sql: migration001CreateStorageMetadata,
  },
];