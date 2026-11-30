
import type { StorageNamespace } from '../types';

import { ValidationError } from '../errors';
import { ERROR_CODES } from '../constants';

/**
 * Validates storage namespaces.
 */
export class NamespaceValidator {
  /**
   * Maximum supported namespace length.
   */
  static readonly DEFAULT_MAX_LENGTH = 1024;

  /**
   * Validate namespace.
   */
  static validate(
    namespace: StorageNamespace | string,
    max = this.DEFAULT_MAX_LENGTH,
  ): boolean {
    if (typeof namespace !== 'string') {
      return false;
    }

    if (!namespace || namespace.length === 0) {
      return false;
    }

    if (namespace !== namespace.trim()) {
      return false;
    }

    if (
      !Number.isInteger(max) ||
      max <= 0 ||
      namespace.length > max
    ) {
      return false;
    }

    return this.validateSegments(namespace);
  }

  /**
   * Validate and throw an error.
   */
  static ensure(
    namespace: StorageNamespace | string,
    max = this.DEFAULT_MAX_LENGTH,
  ): void {
    if (!this.validate(namespace, max)) {
      throw new ValidationError(
        'Invalid storage namespace.',
        {
          code: ERROR_CODES.INVALID_NAMESPACE,
          field: 'namespace',
          context: {
            maxLength: max,
          },
        },
      );
    }
  }

  /**
   * Validate individual namespace segments.
   *
   * Example:
   * production/saas-platform/company-a/v1/tenant
   */
  static validateSegments(namespace: string): boolean {
    if (typeof namespace !== 'string' || !namespace) {
      return false;
    }

    const segments = namespace.split('/');

    if (segments.length === 0) {
      return false;
    }

    return segments.every(segment =>
      /^[a-z0-9][a-z0-9-]*$/.test(segment),
    );
  }

  /**
   * Split namespace into segments.
   *
   * Invalid namespaces return an empty array.
   */
  static parse(namespace: StorageNamespace | string): string[] {
    if (!this.validate(namespace)) {
      return [];
    }

    return namespace.split('/');
  }
}
