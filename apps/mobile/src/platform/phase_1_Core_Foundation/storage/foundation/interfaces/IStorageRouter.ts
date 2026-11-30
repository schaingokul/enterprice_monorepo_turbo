import type { IStorageProvider } from './IStorageProvider';
import type {
  StorageKey,
  StorageRequest,
} from '../types';

/**
 * Result of resolving a storage request.
 */
export interface StorageRouteResult {
  readonly provider: IStorageProvider;
  readonly key: StorageKey;
}

/**
 * Storage router contract.
 *
 * Responsibilities:
 * - Resolve the appropriate storage provider.
 * - Resolve the fully qualified storage key.
 * - Return the provider and key for execution.
 */

export interface IStorageRouter {
  /**
   * Resolve a storage request.
   */
  route(request: StorageRequest): StorageRouteResult;
}
