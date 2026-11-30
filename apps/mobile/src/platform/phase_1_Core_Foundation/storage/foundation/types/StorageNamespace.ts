
/**
 * Unique brand for storage namespaces.
 * Prevents accidental mixing with ordinary strings.
 */
declare const storageNamespaceBrand: unique symbol;

/**
 * Represents a validated storage namespace.
 */
export type StorageNamespace = string & {
  readonly [storageNamespaceBrand]: true;
};

/**
 * Creates and validates a StorageNamespace.
 *
 * Namespace segments are separated by '/'.
 */
export function createStorageNamespace(
  namespace: string,
): StorageNamespace {
  if (
    typeof namespace !== 'string' ||
    namespace.length === 0
  ) {
    throw new Error(
      'Storage namespace must be a non-empty string.',
    );
  }

  if (namespace.trim() !== namespace) {
    throw new Error(
      'Storage namespace cannot contain leading or trailing whitespace.',
    );
  }

  if (
    namespace.includes('\0') ||
    /[\u0000-\u001F\u007F]/.test(namespace)
  ) {
    throw new Error(
      'Storage namespace contains invalid control characters.',
    );
  }

  const segments = namespace.split('/');

  console.log('[StorageNamespace] Validation:', {
  namespace,
  segments,
  segmentCount: segments.length,
});

  if (segments.length !== 7) {
    throw new Error(
      'Storage namespace must contain exactly seven segments.',
    );
  }

  for (const segment of segments) {
    if (
      !segment ||
      segment.trim() !== segment ||
      !/^(?:-|[a-z0-9][a-z0-9-]*)$/.test(segment)
    ) {
      throw new Error(
        `Invalid storage namespace segment: ${segment}`,
      );
    }
  }

  return namespace as StorageNamespace;
}

/**
 * Checks whether a value is a valid StorageNamespace.
 */
export function isStorageNamespace(
  value: unknown,
): value is StorageNamespace {
  if (typeof value !== 'string') {
    return false;
  }

  try {
    createStorageNamespace(value);
    return true;
  } catch {
    return false;
  }
}
