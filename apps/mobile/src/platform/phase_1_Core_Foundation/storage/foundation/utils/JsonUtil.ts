
import { SerializationError } from '../errors';

/**
 * JSON utility helper.
 *
 * Supports standard JSON-compatible values.
 *
 * Date, BigInt and binary values require dedicated
 * serialization handling when their original types
 * must be preserved.
 */
export class JsonUtil {
  /**
   * Convert value to JSON string.
   */
  static stringify<T>(value: T): string {
    try {
      const result = JSON.stringify(value);

      if (result === undefined) {
        throw new TypeError(
          'Value cannot be represented as a JSON string.',
        );
      }

      return result;
    } catch (error) {
      throw new SerializationError(
        'Failed to stringify JSON value.',
        {
          serializer: 'json',
          operation: 'serialize',
          cause: error,
          context: {
            type: typeof value,
          },
        },
      );
    }
  }

  /**
   * Parse JSON string.
   *
   * The generic type is a caller-provided assertion.
   * JSON.parse does not validate the resulting structure.
   */
  static parse<T>(value: string): T {
    try {
      if (typeof value !== 'string') {
        throw new TypeError('JSON input must be a string.');
      }

      return JSON.parse(value) as T;
    } catch (error) {
      throw new SerializationError(
        'Failed to parse JSON value.',
        {
          serializer: 'json',
          operation: 'deserialize',
          cause: error,
          context: {
            inputLength:
              typeof value === 'string' ? value.length : undefined,
          },
        },
      );
    }
  }

  /**
   * Check whether a string contains valid JSON.
   */
  static isValid(value: string): boolean {
    if (typeof value !== 'string') {
      return false;
    }

    try {
      JSON.parse(value);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Deep clone JSON-compatible values.
   *
   * This is not a general-purpose deep clone.
   * It does not preserve Date, BigInt or binary types.
   */
  static clone<T>(value: T): T {
    return this.parse<T>(this.stringify(value));
  }

  /**
   * Safely stringify value.
   *
   * Returns null if serialization fails.
   */
  static safeStringify<T>(value: T): string | null {
    try {
      const result = JSON.stringify(value);

      return result === undefined ? null : result;
    } catch {
      return null;
    }
  }

  /**
   * Safely parse JSON.
   *
   * Returns null on failure.
   *
   * Note: Valid JSON null and parsing failure
   * cannot be distinguished through this method.
   */
  static safeParse<T>(value: string): T | null {
    try {
      if (typeof value !== 'string') {
        return null;
      }

      return JSON.parse(value) as T;
    } catch {
      return null;
    }
  }

  /**
   * Parse JSON and explicitly indicate success or failure.
   */
  static tryParse<T>(
    value: string,
  ):
    | { readonly success: true; readonly data: T }
    | { readonly success: false; readonly error: unknown } {
    try {
      if (typeof value !== 'string') {
        throw new TypeError('JSON input must be a string.');
      }

      return {
        success: true,
        data: JSON.parse(value) as T,
      };
    } catch (error) {
      return {
        success: false,
        error,
      };
    }
  }
}
