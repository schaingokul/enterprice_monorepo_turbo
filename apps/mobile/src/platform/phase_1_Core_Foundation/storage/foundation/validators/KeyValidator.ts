
import type { StorageKey } from '../types';

import { ValidationError } from '../errors';
import { ERROR_CODES } from '../constants';

/**
 * Validates storage keys.
 */
export class KeyValidator {
  /**
   * Maximum supported storage key length.
   */
  static readonly DEFAULT_MAX_LENGTH = 256;

  /**
   * Validate storage key.
   */
  static validate(
    key: StorageKey | string,
    max = this.DEFAULT_MAX_LENGTH,
  ): boolean {
    if (typeof key !== 'string') {
      return false;
    }

    if (!key || key.length === 0) {
      return false;
    }

    if (key !== key.trim()) {
      return false;
    }

    if (!this.maxLength(key, max)) {
      return false;
    }

    // Reject null characters and control characters.
    if (/[\u0000-\u001F\u007F]/.test(key)) {
      return false;
    }

    return true;
  }

  /**
   * Validate and throw an error.
   */
  static ensure(
    key: StorageKey | string,
    max = this.DEFAULT_MAX_LENGTH,
  ): void {
    if (!this.validate(key, max)) {
      throw new ValidationError(
        'Invalid storage key.',
        {
          code: ERROR_CODES.INVALID_KEY,
          field: 'key',
          context: {
            maxLength: max,
          },
        },
      );
    }
  }

  /**
   * Check key length.
   */
  static maxLength(
    key: string,
    max = this.DEFAULT_MAX_LENGTH,
  ): boolean {
    if (
      typeof key !== 'string' ||
      !Number.isInteger(max) ||
      max <= 0
    ) {
      return false;
    }

    return key.length <= max;
  }

  /**
   * Sanitize key explicitly when requested.
   *
   * This method does not guarantee uniqueness.
   * Do not use it automatically during storage operations.
   */
  static sanitize(key: string): string {
    if (typeof key !== 'string') {
      throw new ValidationError(
        'Storage key must be a string.',
        {
          code: ERROR_CODES.INVALID_KEY,
          field: 'key',
        },
      );
    }

    return key
      .trim()
      .replace(/\s+/g, '_')
      .replace(/[\u0000-\u001F\u007F]/g, '');
  }
}
