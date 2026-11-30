import type { ProviderType } from './ProviderType';
import type { StorageNamespace } from './StorageNamespace';

/**
 * Metadata associated with a stored item.
 */
export interface StorageMetadata {
   readonly provider?: ProviderType;
   readonly namespace?: StorageNamespace;

   readonly createdAt: number;
   readonly updatedAt: number;

   readonly expiresAt?: number;
   readonly version?: string;
}
