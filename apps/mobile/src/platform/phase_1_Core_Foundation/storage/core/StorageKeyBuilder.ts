
import type {
  StorageKey,
  StorageNamespace,
} from '../foundation';

import { NamespaceBuilder } from '../foundation/utils/NamespaceBuilder';

import {
  createStorageKey,
  isValidLogicalKey,
} from '../foundation/types/StorageKey';

/**
 * Parsed fully qualified storage key.
 */
export interface ParsedStorageKey {
  /**
   * Tenant or application namespace.
   */
  readonly namespace: StorageNamespace;

  /**
   * Original logical storage key.
   */
  readonly key: StorageKey;
}

/**
 * Storage Key Builder.
 *
 * Responsibilities:
 * - Build fully qualified storage keys.
 * - Parse fully qualified storage keys.
 * - Validate namespace and logical key.
 * - Prevent invalid key formats.
 *
 * Key format:
 * namespace.logical-key
 *
 * Example:
 * tenant_101.access_token
 */
export class StorageKeyBuilder {
  /**
   * Namespace separator.
   */
  private static readonly SEPARATOR = '.';

  /**
   * Build a fully qualified storage key.
   *
   * @param namespace Tenant namespace.
   * @param key Logical storage key.
   */
  public static build(
    namespace: StorageNamespace,
    key: string,
  ): StorageKey {
    this.validateNamespace(namespace);

    if (!isValidLogicalKey(key)) {
      throw new Error(
        'StorageKeyBuilder: Invalid logical storage key.',
      );
    }

    const logicalKey = createStorageKey(key);

    return `${namespace}${this.SEPARATOR}${logicalKey}` as StorageKey;
  }

  /**
   * Parse a fully qualified storage key.
   *
   * Example:
   * tenant_101.access_token
   *
   * Result:
   * {
   *   namespace: 'tenant_101',
   *   key: 'access_token'
   * }
   */
  public static parse(
    value: string,
  ): ParsedStorageKey {
    if (typeof value !== 'string' || value.length === 0) {
      throw new Error(
        'StorageKeyBuilder: Invalid fully qualified key.',
      );
    }

    const separatorIndex = value.indexOf(this.SEPARATOR);

    if (
      separatorIndex <= 0 ||
      separatorIndex === value.length - 1
    ) {
      throw new Error(
        'StorageKeyBuilder: Invalid fully qualified key format.',
      );
    }

    const namespaceValue = value.slice(
      0,
      separatorIndex,
    );

    const logicalKeyValue = value.slice(
      separatorIndex + 1,
    );

    const namespace =
      namespaceValue as StorageNamespace;

    this.validateNamespace(namespace);

    if (!isValidLogicalKey(logicalKeyValue)) {
      throw new Error(
        'StorageKeyBuilder: Invalid logical storage key.',
      );
    }

    return Object.freeze({
      namespace,
      key: logicalKeyValue as StorageKey,
    });
  }

  /**
   * Validate a fully qualified storage key.
   */
  public static validate(
    value: unknown,
  ): value is StorageKey {
    if (typeof value !== 'string') {
      return false;
    }

    try {
      this.parse(value);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Check whether a qualified key belongs
   * to the specified namespace.
   */
  public static belongsToNamespace(
    value: string,
    namespace: StorageNamespace,
  ): boolean {
    try {
      this.validateNamespace(namespace);

      const parsed = this.parse(value);

      return parsed.namespace === namespace;
    } catch {
      return false;
    }
  }

  /**
   * Validate a storage namespace.
   */
  private static validateNamespace(
    namespace: StorageNamespace,
  ): void {
    if (!NamespaceBuilder.validate(namespace)) {
      throw new Error(
        'StorageKeyBuilder: Invalid storage namespace.',
      );
    }
  }
}
