/**
 * Defines the ownership scope of stored data.
 */
export type StorageScope =
  | 'global'
  | 'application'
  | 'tenant'
  | 'user'
  | 'session'
  | 'temporary'
  | 'feature';
