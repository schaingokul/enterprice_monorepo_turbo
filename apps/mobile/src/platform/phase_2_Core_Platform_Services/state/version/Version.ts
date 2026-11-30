
/**
 * State Engine Version
 *
 * Represents a semantic version:
 *
 * major.minor.patch
 *
 * Examples:
 * - 4.0.0
 * - 4.2.1
 * - 5.0.0
 *
 * Pre-release and build metadata are also supported:
 *
 * - 5.0.0-beta.1
 * - 5.0.0+build.123
 */

export interface Version {
  readonly major: number;
  readonly minor: number;
  readonly patch: number;

  /**
   * Optional pre-release identifier.
   *
   * Example:
   * beta.1
   */
  readonly prerelease?: string;

  /**
   * Optional build metadata.
   *
   * Example:
   * build.123
   */
  readonly build?: string;
}

/**
 * Creates a Version object.
 */
export function createVersion(
  major: number,
  minor: number,
  patch: number,
  prerelease?: string,
  build?: string,
): Version {
  validateVersionPart(major, 'major');
  validateVersionPart(minor, 'minor');
  validateVersionPart(patch, 'patch');

  return {
    major,
    minor,
    patch,
    ...(prerelease ? { prerelease } : {}),
    ...(build ? { build } : {}),
  };
}

/**
 * Parse a semantic version string.
 *
 * Examples:
 *
 * parseVersion('5.0.0')
 * parseVersion('5.2.1-beta.1')
 * parseVersion('5.2.1+build.123')
 */
export function parseVersion(value: string): Version {
  if (!value || typeof value !== 'string') {
    throw new Error(
      '[Version] Version must be a non-empty string.',
    );
  }

  const normalized = value.trim().replace(/^v/, '');

  const match = normalized.match(
    /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$/,
  );

  if (!match) {
    throw new Error(
      `[Version] Invalid semantic version: "${value}".`,
    );
  }

  const [, major, minor, patch, prerelease, build] = match;

  return createVersion(
    Number(major),
    Number(minor),
    Number(patch),
    prerelease,
    build,
  );
}

/**
 * Convert a Version object into a semantic version string.
 */
export function versionToString(
  version: Version,
): string {
  const base = `${version.major}.${version.minor}.${version.patch}`;

  const prerelease = version.prerelease
    ? `-${version.prerelease}`
    : '';

  const build = version.build
    ? `+${version.build}`
    : '';

  return `${base}${prerelease}${build}`;
}

/**
 * Compare two versions.
 *
 * Returns:
 *
 * - negative number → left < right
 * - 0                → equal
 * - positive number  → left > right
 */
export function compareVersions(
  left: Version,
  right: Version,
): number {
  if (left.major !== right.major) {
    return left.major - right.major;
  }

  if (left.minor !== right.minor) {
    return left.minor - right.minor;
  }

  if (left.patch !== right.patch) {
    return left.patch - right.patch;
  }

  return comparePrerelease(
    left.prerelease,
    right.prerelease,
  );
}

/**
 * Check whether two versions are equal.
 */
export function isVersionEqual(
  left: Version,
  right: Version,
): boolean {
  return compareVersions(left, right) === 0;
}

/**
 * Check whether left version is greater than right version.
 */
export function isVersionGreater(
  left: Version,
  right: Version,
): boolean {
  return compareVersions(left, right) > 0;
}

/**
 * Check whether left version is less than right version.
 */
export function isVersionLess(
  left: Version,
  right: Version,
): boolean {
  return compareVersions(left, right) < 0;
}

/**
 * Validate major/minor/patch values.
 */
function validateVersionPart(
  value: number,
  name: string,
): void {
  if (
    !Number.isInteger(value) ||
    value < 0
  ) {
    throw new Error(
      `[Version] ${name} must be a non-negative integer.`,
    );
  }
}

/**
 * Compare semantic-version prerelease identifiers.
 *
 * Release versions have higher precedence than prerelease versions.
 *
 * Example:
 *
 * 5.0.0-beta < 5.0.0
 */
function comparePrerelease(
  left?: string,
  right?: string,
): number {
  if (!left && !right) {
    return 0;
  }

  if (!left) {
    return 1;
  }

  if (!right) {
    return -1;
  }

  const leftParts = left.split('.');
  const rightParts = right.split('.');

  const length = Math.max(
    leftParts.length,
    rightParts.length,
  );

  for (let index = 0; index < length; index++) {
    const leftPart = leftParts[index];
    const rightPart = rightParts[index];

    if (leftPart === undefined) {
      return -1;
    }

    if (rightPart === undefined) {
      return 1;
    }

    if (leftPart === rightPart) {
      continue;
    }

    const leftNumber = Number(leftPart);
    const rightNumber = Number(rightPart);

    const leftIsNumeric =
      Number.isInteger(leftNumber) &&
      String(leftNumber) === leftPart;

    const rightIsNumeric =
      Number.isInteger(rightNumber) &&
      String(rightNumber) === rightPart;

    if (leftIsNumeric && rightIsNumeric) {
      return leftNumber - rightNumber;
    }

    if (leftIsNumeric) {
      return -1;
    }

    if (rightIsNumeric) {
      return 1;
    }

    return leftPart < rightPart ? -1 : 1;
  }

  return 0;
}

