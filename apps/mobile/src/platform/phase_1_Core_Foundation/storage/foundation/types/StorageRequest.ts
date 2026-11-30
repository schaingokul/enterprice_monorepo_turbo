
import type {
  StorageKey,
  StorageNamespace,
  StorageValue,
} from '../../foundation';

import type {
  StorageOperation,
  KeyStorageOperation,
  NamespaceStorageOperation,
  ProviderType,
} from '../../foundation';

/**
 * Represents a storage operation request.
 *
 * Each request belongs to a specific tenant namespace.
 *
 * The namespace identifies the tenant context, while the key
 * identifies the fully qualified storage key.
 */


interface StorageRequestOptions<T extends StorageValue> {
  readonly namespace: StorageNamespace;
  readonly value?: T;
  readonly providerId?: string;
  readonly provider?: ProviderType;
  readonly secure?: boolean;
  readonly size?: number;
  readonly metadata?: Readonly<Record<string, unknown>>;
}

export type StorageRequest<
  T extends StorageValue = StorageValue,
> =
  | (
      StorageRequestOptions<T> & {
        readonly operation: KeyStorageOperation;
        readonly key: StorageKey;
      }
    )
  | (
      StorageRequestOptions<T> & {
        readonly operation: NamespaceStorageOperation;
      }
    );