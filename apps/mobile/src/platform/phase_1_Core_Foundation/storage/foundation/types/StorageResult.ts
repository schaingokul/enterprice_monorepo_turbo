
import type { StorageMetadata } from './StorageMetadata';

/**
 * Error information returned by storage operations.
 */
export interface StorageErrorDetails {
  readonly code: string;
  readonly message: string;
  readonly cause?: unknown;
}

/**
 * Successful storage operation result.
 */
export interface StorageSuccess<T = unknown> {
  readonly success: true;
  readonly data: T;
  readonly metadata?: StorageMetadata;
  readonly message?: string;
}

/**
 * Failed storage operation result.
 */
export interface StorageFailure {
  readonly success: false;
  readonly error: StorageErrorDetails;
  readonly metadata?: StorageMetadata;
  readonly message?: string;
}

/**
 * Standard result returned by storage operations.
 */
export type StorageResult<T = unknown> =
  | StorageSuccess<T>
  | StorageFailure;


  /**
 * Successful result when a requested key exists.
 */
export interface StorageGetSuccess<T> {
  readonly success: true;
  readonly found: true;
  readonly data: T;
  readonly metadata?: StorageMetadata;
  readonly message?: string;
}


/**
 * Successful result when a requested key does not exist.
 */
export interface StorageGetNotFound {
  readonly success: true;
  readonly found: false;
  readonly metadata?: StorageMetadata;
  readonly message?: string;
}


/**
 * Result returned by storage retrieval operations.
 */
export type StorageGetResult<T> =
  | StorageGetSuccess<T>
  | StorageGetNotFound
  | StorageFailure;