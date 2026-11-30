
import type {
  StorageKey,
  StorageNamespace,
} from '../foundation';

import { StorageKeyBuilder } from '../core';

import { isValidLogicalKey } from '../foundation/types/StorageKey';

/**
 * Namespace Resolver.
 *
 * Responsibilities:
 * - Resolve logical keys into fully qualified keys.
 * - Validate tenant namespace.
 * - Prevent duplicate namespace prefixes.
 * - Ensure an existing qualified key belongs to the requested tenant.
 *
 * Namespace format:
 * tenant_101.access_token
 */
export class NamespaceResolver {
  /**
   * Resolve a storage key for a namespace.
   *
   * Supports:
   * 1. Logical keys: access_token
   * 2. Already qualified keys: tenant_101.access_token
   *
   * Existing qualified keys are not qualified again.
   */
  public resolve(
    namespace: StorageNamespace,
    key: string,
  ): StorageKey {
    if (!namespace) {
      throw new Error(
        'NamespaceResolver: Namespace is required.',
      );
    }

    if (typeof key !== 'string' || key.length === 0) {
      throw new Error(
        'NamespaceResolver: Storage key is required.',
      );
    }

    /**
     * Check whether the key is already fully qualified.
     */
    if (StorageKeyBuilder.validate(key)) {
      const parsed = StorageKeyBuilder.parse(key);

      if (parsed.namespace !== namespace) {
        throw new Error(
          `NamespaceResolver: Namespace mismatch. ` +
          `Expected "${namespace}" but received "${parsed.namespace}".`,
        );
      }

      return key as StorageKey;
    }

    /**
     * Validate the logical key before building.
     */
    if (!isValidLogicalKey(key)) {
      throw new Error(
        'NamespaceResolver: Invalid logical storage key.',
      );
    }

    /**
     * Build the fully qualified key.
     */
    return StorageKeyBuilder.build(namespace, key);
  }
}
