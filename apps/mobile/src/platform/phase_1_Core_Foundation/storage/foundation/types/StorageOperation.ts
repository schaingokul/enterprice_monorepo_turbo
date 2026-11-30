/**
 * Defines the operations supported by the storage engine.
 */
export type StorageOperation =
  | 'get'
  | 'set'
  | 'update'
  | 'delete'
  | 'clear'
  | 'has'
  | 'keys';


  export type KeyStorageOperation =
  | 'get'
  | 'set'
  | 'update'
  | 'delete'
  | 'has';

export type NamespaceStorageOperation =
  | 'clear'
  | 'keys';