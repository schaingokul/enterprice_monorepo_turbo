
import type {
  ProviderType,
  StorageKey,
  StorageMetadata,
  StorageNamespace,
  StorageOperation,
} from '../types';

/**
 * Operations that can produce storage error events.
 */
export type StorageEventOperation =
  | StorageOperation
  | 'has'
  | 'initialize'
  | 'destroy';

/**
 * Base storage event.
 */
export interface BaseStorageEvent {
  /**
   * Event timestamp in milliseconds.
   */
  readonly timestamp: number;

  /**
   * Storage provider implementation type.
   */
  readonly provider?: ProviderType;

  /**
   * Unique provider instance name.
   */
  readonly providerName?: string;

  /**
   * Storage namespace.
   */
  readonly namespace?: StorageNamespace;
}

/**
 * Fired when a value is stored.
 *
 * Does not expose the actual stored value.
 */
export interface StorageSetEvent extends BaseStorageEvent {
  readonly key: StorageKey;

  readonly metadata?: StorageMetadata;

  readonly duration?: number;
}

/**
 * Fired when a value is read.
 */
export interface StorageGetEvent extends BaseStorageEvent {
  readonly key: StorageKey;

  readonly found: boolean;

  readonly duration?: number;
}

/**
 * Fired when a value is updated.
 *
 * Does not expose old or new stored values.
 */
export interface StorageUpdateEvent extends BaseStorageEvent {
  readonly key: StorageKey;

  readonly metadata?: StorageMetadata;

  readonly duration?: number;
}

/**
 * Fired when a value is removed.
 */
export interface StorageRemoveEvent extends BaseStorageEvent {
  readonly key: StorageKey;

  readonly duration?: number;
}

/**
 * Fired when storage is cleared.
 */
export interface StorageClearEvent extends BaseStorageEvent {
  readonly removedCount?: number;

  readonly duration?: number;
}

/**
 * Fired when a storage operation fails.
 */
export interface StorageErrorEvent extends BaseStorageEvent {
  readonly operation: StorageEventOperation;

  readonly key?: StorageKey;

  readonly error: Error;
}
