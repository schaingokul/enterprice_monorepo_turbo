
/**
 * String utility helper.
 */
export class StringUtil {
  /**
   * Check string value.
   */
  static isString(value: unknown): value is string {
    return typeof value === 'string';
  }

  /**
   * Check empty or whitespace-only string.
   */
  static isEmpty(value?: string | null): boolean {
    return (
      value === undefined ||
      value === null ||
      value.trim().length === 0
    );
  }

  /**
   * Normalize string into a lowercase identifier.
   *
   * Example:
   * "Company A HR" => "company-a-hr"
   *
   * Intended for identifiers, not general text.
   */
  static normalize(value: string): string {
    return value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  /**
   * Convert string to camelCase.
   *
   * Example:
   * "storage-provider" => "storageProvider"
   */
  static camelCase(value: string): string {
    return value
      .trim()
      .toLowerCase()
      .replace(/[-_\s]+(.)?/g, (_, char: string | undefined) =>
        char ? char.toUpperCase() : '',
      );
  }

  /**
   * Convert string to PascalCase.
   *
   * Example:
   * "storage-provider" => "StorageProvider"
   */
  static pascalCase(value: string): string {
    const result = this.camelCase(value);

    if (!result) {
      return '';
    }

    return result.charAt(0).toUpperCase() + result.slice(1);
  }

  /**
   * Remove all whitespace characters.
   */
  static removeSpaces(value: string): string {
    return value.replace(/\s+/g, '');
  }

  /**
   * Check whether string starts with prefix.
   */
  static startsWith(value: string, prefix: string): boolean {
    return value.startsWith(prefix);
  }

  /**
   * Check whether string ends with suffix.
   */
  static endsWith(value: string, suffix: string): boolean {
    return value.endsWith(suffix);
  }

  /**
   * Join string parts.
   *
   * Removes null, undefined, and empty or whitespace-only values.
   */
  static join(
    separator: string,
    ...values: Array<string | undefined | null>
  ): string {
    return values
      .filter(
        (value): value is string =>
          value !== undefined &&
          value !== null &&
          value.trim().length > 0,
      )
      .map(value => value.trim())
      .join(separator);
  }

  /**
   * Mask sensitive string values.
   *
   * Example:
   * "abcdef123" => "abc***123"
   *
   * Short values are completely masked.
   */
  static mask(value: string, visible = 3): string {
    if (!Number.isInteger(visible) || visible < 0) {
      throw new RangeError(
        'Visible character count must be a non-negative integer.',
      );
    }

    if (visible === 0) {
      return '*'.repeat(value.length);
    }

    if (value.length <= visible * 2) {
      return '*'.repeat(value.length);
    }

    return (
      value.slice(0, visible) +
      '*'.repeat(value.length - visible * 2) +
      value.slice(-visible)
    );
  }
}
