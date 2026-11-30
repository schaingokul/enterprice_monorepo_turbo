
import type { StorageValue } from '../types';

import { ValidationError } from '../errors';
import { ERROR_CODES } from '../constants';

/**
 * Validates storage values.
 */
export class ValueValidator {
  /**
   * Maximum supported object nesting depth.
   */
  static readonly MAX_DEPTH = 100;

  /**
   * Check whether a value is supported by the SDK.
   */
  static validate(value: unknown): value is StorageValue {
    if (value === undefined) {
      return false;
    }

    return this.isSupported(value, new WeakSet<object>(), 0);
  }

  /**
   * Validate and throw an error.
   */
  static ensure(value: unknown): asserts value is StorageValue {
    if (!this.validate(value)) {
      throw new ValidationError(
        'Invalid or unsupported storage value.',
        {
          code: ERROR_CODES.INVALID_VALUE,
          field: 'value',
        },
      );
    }
  }

  /**
   * Recursively validate supported values.
   */
  private static isSupported(
    value: unknown,
    ancestors: WeakSet<object>,
    depth: number,
  ): boolean {
    if (depth > this.MAX_DEPTH) {
      return false;
    }

    if (value === null) {
      return true;
    }

    switch (typeof value) {
      case 'string':
      case 'boolean':
      case 'bigint':
        return true;

      case 'number':
        return Number.isFinite(value);

      case 'undefined':
      case 'function':
      case 'symbol':
        return false;
    }

    if (typeof value !== 'object') {
      return false;
    }

    // Date
    if (value instanceof Date) {
      return Number.isFinite(value.getTime());
    }

    // Binary values
    if (
      value instanceof Uint8Array ||
      value instanceof ArrayBuffer
    ) {
      return true;
    }

    // Blob support where available.
    if (
      typeof Blob !== 'undefined' &&
      value instanceof Blob
    ) {
      return true;
    }

    // Circular reference detection.
    if (ancestors.has(value)) {
      return false;
    }

    ancestors.add(value);

    try {
      // Arrays
      if (Array.isArray(value)) {
        return value.every(item =>
          this.isSupported(item, ancestors, depth + 1),
        );
      }

      // Only plain objects are supported.
      const prototype = Object.getPrototypeOf(value);

      if (
        prototype !== Object.prototype &&
        prototype !== null
      ) {
        return false;
      }

      // Validate all own enumerable properties.
      for (const key of Object.keys(value)) {
        if (
          !this.isSupported(
            (value as Record<string, unknown>)[key],
            ancestors,
            depth + 1,
          )
        ) {
          return false;
        }
      }

      return true;
    } catch {
      // Handles objects with unusual or throwing accessors.
      return false;
    } finally {
      ancestors.delete(value);
    }
  }

  /**
   * Check whether a value has a supported structure.
   *
   * This does not mean JSON.stringify can encode it.
   */
  static isSerializable(value: unknown): boolean {
    return this.validate(value);
  }

  /**
   * Get the storage value type.
   */
  static getType(value: unknown): string {
    if (value === null) {
      return 'null';
    }

    if (value instanceof Date) {
      return 'date';
    }

    if (
      value instanceof Uint8Array ||
      value instanceof ArrayBuffer ||
      (
        typeof Blob !== 'undefined' &&
        value instanceof Blob
      )
    ) {
      return 'binary';
    }

    if (Array.isArray(value)) {
      return 'array';
    }

    return typeof value;
  }
}
