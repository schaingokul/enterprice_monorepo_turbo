
// /**
//  * Application database schema definitions.
//  *
//  * Describes the generic storage tables used by the
//  * Context-Based Storage SDK.
//  */

// export interface StorageTableSchema {
//   readonly tableName: string;
//   readonly primaryKey: readonly string[];
//   readonly columns: readonly string[];
// }

// export interface ApplicationDatabaseSchema {
//   readonly version: number;
//   readonly tables: {
//     readonly storage: StorageTableSchema;
//     readonly storageMetadata: StorageTableSchema;
//     readonly migrations: StorageTableSchema;
//   };
// }

// export const databaseSchema: ApplicationDatabaseSchema = {
//   version: 1,

//   tables: {
//     storage: {
//       tableName: 'storage',
//       primaryKey: ['tenant_id', 'namespace', 'key'],
//       columns: [
//         'tenant_id',
//         'namespace',
//         'key',
//         'value',
//         'created_at',
//         'updated_at',
//       ],
//     },

//     storageMetadata: {
//       tableName: 'storage_metadata',
//       primaryKey: ['tenant_id', 'namespace', 'key'],
//       columns: [
//         'tenant_id',
//         'namespace',
//         'key',
//         'metadata',
//       ],
//     },

//     migrations: {
//       tableName: 'storage_sdk_migrations',
//       primaryKey: ['id'],
//       columns: [
//         'id',
//         'migration_name',
//         'executed_at',
//       ],
//     },
//   },
// };
