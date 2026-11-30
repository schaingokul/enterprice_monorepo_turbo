declare const storageKeyBrand: unique symbol;

/**
 * Represents a validated storage key.
 *
 * Used for logical keys and fully qualified storage keys.
 */
export type StorageKey = string & {
  readonly [storageKeyBrand]: true;
};

/**
 * Validates a logical storage key.
 */
export function isValidLogicalKey(
  key: unknown,
): key is string {
  if (
    typeof key !== 'string' ||
    !key ||
    key.trim() !== key
  ) {
    return false;
  }

  return !(
    key.startsWith('.') ||
    key.endsWith('.') ||
    key.includes('..') ||
    key.includes('/') ||
    key.includes('\\') ||
    /[\u0000-\u001F\u007F]/.test(key)
  );
}

/**
 * Creates a validated logical storage key.
 */
export function createStorageKey(
  key: string,
): StorageKey {
  if (!isValidLogicalKey(key)) {
    throw new Error(
      'Invalid storage key format.',
    );
  }

  return key as StorageKey;
}

/**
 * Checks whether a value is a valid logical storage key.
 */
export function isStorageKey(
  value: unknown,
): value is StorageKey {
  return isValidLogicalKey(value);
}