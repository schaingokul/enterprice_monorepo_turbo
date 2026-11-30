
/**
 * Object utility helper.
 */
export class ObjectUtil {
  /**
   * Check whether a value is a plain object.
   *
   * Excludes arrays, Date, Map, Set and class instances.
   */
  static isObject(
    value: unknown,
  ): value is Record<string, unknown> {
    return this.isPlainObject(value);
  }

  /**
   * Check whether a value is a plain object.
   */
  static isPlainObject(
    value: unknown,
  ): value is Record<string, unknown> {
    if (value === null || typeof value !== 'object') {
      return false;
    }

    const prototype = Object.getPrototypeOf(value);

    return (
      prototype === Object.prototype ||
      prototype === null
    );
  }

  /**
   * Deep merge plain objects.
   *
   * Arrays and non-plain objects are replaced,
   * not recursively merged.
   */
  static merge<T extends Record<string, unknown>>(
    target: T,
    source: Partial<T>,
  ): T {
    if (
      !this.isPlainObject(target) ||
      !this.isPlainObject(source)
    ) {
      throw new TypeError(
        'Merge requires plain object inputs.',
      );
    }

    return this.deepMerge(
      target,
      source as Record<string, unknown>,
    ) as T;
  }

  /**
   * Internal recursive merge.
   */
  private static deepMerge(
    target: Record<string, unknown>,
    source: Record<string, unknown>,
  ): Record<string, unknown> {
    const result: Record<string, unknown> = {
      ...target,
    };

    for (const key of Object.keys(source)) {
      // Prevent prototype pollution.
      if (this.isUnsafeKey(key)) {
        continue;
      }

      const sourceValue = source[key];
      const targetValue = result[key];

      if (
        this.isPlainObject(sourceValue) &&
        this.isPlainObject(targetValue)
      ) {
        result[key] = this.deepMerge(
          targetValue,
          sourceValue,
        );
      } else {
        Object.defineProperty(result, key, {
          value: sourceValue,
          enumerable: true,
          configurable: true,
          writable: true,
        });
      }
    }

    return result;
  }

  /**
   * Check whether an object key is unsafe.
   */
  private static isUnsafeKey(key: string): boolean {
    return (
      key === '__proto__' ||
      key === 'constructor' ||
      key === 'prototype'
    );
  }

  /**
   * Deep clone supported values.
   *
   * Preserves Date and binary values.
   * Supports circular references.
   *
   * Unsupported class instances are rejected.
   */
  static clone<T>(value: T): T {
    return this.deepClone(value, new WeakMap()) as T;
  }

  /**
   * Internal recursive clone.
   */
  private static deepClone(
    value: unknown,
    visited: WeakMap<object, unknown>,
  ): unknown {
    if (value === null || typeof value !== 'object') {
      return value;
    }

    const existing = visited.get(value);

    if (existing !== undefined) {
      return existing;
    }

    // Date
    if (value instanceof Date) {
      return new Date(value.getTime());
    }

    // Uint8Array
    if (value instanceof Uint8Array) {
      return value.slice();
    }

    // ArrayBuffer
    if (value instanceof ArrayBuffer) {
      return value.slice(0);
    }

    // Blob, where supported.
    if (
      typeof Blob !== 'undefined' &&
      value instanceof Blob
    ) {
      return value.slice(0, value.size, value.type);
    }

    // Array
    if (Array.isArray(value)) {
      const result: unknown[] = [];

      visited.set(value, result);

      for (const item of value) {
        result.push(this.deepClone(item, visited));
      }

      return result;
    }

    // Plain object
    if (this.isPlainObject(value)) {
      const result: Record<string, unknown> =
        Object.create(Object.getPrototypeOf(value));

      visited.set(value, result);

      for (const key of Object.keys(value)) {
        Object.defineProperty(result, key, {
          value: this.deepClone(
            value[key],
            visited,
          ),
          enumerable: true,
          configurable: true,
          writable: true,
        });
      }

      return result;
    }

    throw new TypeError(
      'Unsupported object type for deep cloning.',
    );
  }

  /**
   * Remove undefined properties from an object.
   */
  static removeUndefined<T extends Record<string, unknown>>(
    object: T,
  ): Partial<T> {
    return Object.fromEntries(
      Object.entries(object).filter(
        ([, value]) => value !== undefined,
      ),
    ) as Partial<T>;
  }

  /**
   * Check whether an object has its own property.
   */
  static hasKey(
    object: unknown,
    key: string,
  ): boolean {
    if (
      object === null ||
      (typeof object !== 'object' &&
        typeof object !== 'function')
    ) {
      return false;
    }

    return Object.prototype.hasOwnProperty.call(
      object,
      key,
    );
  }

  /**
   * Get nested property using dot notation.
   *
   * Supports objects and numeric array indexes.
   */
  static get<T>(
    object: unknown,
    path: string,
  ): T | undefined {
    if (
      typeof path !== 'string' ||
      path.length === 0
    ) {
      return undefined;
    }

    const segments = path.split('.');

    let current: unknown = object;

    for (const key of segments) {
      if (
        this.isUnsafeKey(key) ||
        current === null ||
        current === undefined
      ) {
        return undefined;
      }

      if (Array.isArray(current)) {
        if (!/^(0|[1-9]\d*)$/.test(key)) {
          return undefined;
        }

        current = current[Number(key)];
        continue;
      }

      if (
        typeof current !== 'object' ||
        !this.hasKey(current, key)
      ) {
        return undefined;
      }

      current = (
        current as Record<string, unknown>
      )[key];
    }

    return current as T | undefined;
  }

  /**
   * Check whether an object has no own
   * enumerable properties.
   */
  static isEmpty(object: unknown): boolean {
    if (
      object === null ||
      (typeof object !== 'object' &&
        typeof object !== 'function')
    ) {
      return true;
    }

    return Object.keys(object).length === 0;
  }
}
