
/**
 * State Engine Version Range
 *
 * Represents a semantic-version requirement.
 *
 * Supported examples:
 *
 * - 5.0.0
 * - =5.0.0
 * - ^5.0.0
 * - ~5.0.0
 * - >=5.0.0
 * - >5.0.0
 * - <=5.0.0
 * - <5.0.0
 * - >=4.0.0 <6.0.0
 * - *
 */

import {
  Version,
  parseVersion,
  compareVersions,
} from './Version';

export type VersionRangeOperator =
  | 'exact'
  | 'greater'
  | 'greaterOrEqual'
  | 'less'
  | 'lessOrEqual'
  | 'caret'
  | 'tilde'
  | 'any';

export interface VersionRange {
  readonly raw: string;
  readonly operator: VersionRangeOperator;
  readonly version?: Version;
  readonly comparators?: VersionComparator[];
}

export interface VersionComparator {
  readonly operator:
    | '>'
    | '>='
    | '<'
    | '<='
    | '=';
  readonly version: Version;
}

/**
 * Parse a version range.
 */
export function parseVersionRange(
  value: string,
): VersionRange {
  if (!value || typeof value !== 'string') {
    throw new Error(
      '[VersionRange] Version range must be a non-empty string.',
    );
  }

  const raw = value.trim();

  if (
    raw === '*' ||
    raw.toLowerCase() === 'latest'
  ) {
    return {
      raw,
      operator: 'any',
    };
  }

  /**
   * Multiple comparator expressions.
   *
   * Example:
   *
   * >=4.0.0 <6.0.0
   */
  if (raw.includes(' ')) {
    const parts = raw
      .split(/\s+/)
      .filter(Boolean);

    const comparators = parts.map(
      parseComparator,
    );

    return {
      raw,
      operator: 'exact',
      comparators,
    };
  }

  if (raw.startsWith('^')) {
    return {
      raw,
      operator: 'caret',
      version: parseVersion(raw.substring(1)),
    };
  }

  if (raw.startsWith('~')) {
    return {
      raw,
      operator: 'tilde',
      version: parseVersion(raw.substring(1)),
    };
  }

  if (raw.startsWith('>=')) {
    return {
      raw,
      operator: 'greaterOrEqual',
      version: parseVersion(raw.substring(2)),
    };
  }

  if (raw.startsWith('<=')) {
    return {
      raw,
      operator: 'lessOrEqual',
      version: parseVersion(raw.substring(2)),
    };
  }

  if (raw.startsWith('>')) {
    return {
      raw,
      operator: 'greater',
      version: parseVersion(raw.substring(1)),
    };
  }

  if (raw.startsWith('<')) {
    return {
      raw,
      operator: 'less',
      version: parseVersion(raw.substring(1)),
    };
  }

  if (raw.startsWith('=')) {
    return {
      raw,
      operator: 'exact',
      version: parseVersion(raw.substring(1)),
    };
  }

  return {
    raw,
    operator: 'exact',
    version: parseVersion(raw),
  };
}

/**
 * Check whether a version satisfies a version range.
 */
export function satisfiesVersion(
  version: Version,
  range: VersionRange,
): boolean {
  switch (range.operator) {
    case 'any':
      return true;

    case 'exact':
      if (range.comparators) {
        return range.comparators.every(
          comparator =>
            compareWithComparator(
              version,
              comparator,
            ),
        );
      }

      return !!range.version &&
        compareVersions(
          version,
          range.version,
        ) === 0;

    case 'greater':
      return (
        !!range.version &&
        compareVersions(
          version,
          range.version,
        ) > 0
      );

    case 'greaterOrEqual':
      return (
        !!range.version &&
        compareVersions(
          version,
          range.version,
        ) >= 0
      );

    case 'less':
      return (
        !!range.version &&
        compareVersions(
          version,
          range.version,
        ) < 0
      );

    case 'lessOrEqual':
      return (
        !!range.version &&
        compareVersions(
          version,
          range.version,
        ) <= 0
      );

    case 'caret':
      return satisfiesCaret(
        version,
        range.version,
      );

    case 'tilde':
      return satisfiesTilde(
        version,
        range.version,
      );

    default:
      return false;
  }
}

/**
 * ^5.0.0
 *
 * Means:
 *
 * >=5.0.0 <6.0.0
 */
function satisfiesCaret(
  version: Version,
  minimum?: Version,
): boolean {
  if (!minimum) {
    return false;
  }

  const lowerBound =
    compareVersions(
      version,
      minimum,
    ) >= 0;

  const upperBound = {
    major: minimum.major + 1,
    minor: 0,
    patch: 0,
  };

  return (
    lowerBound &&
    compareVersions(
      version,
      upperBound,
    ) < 0
  );
}

/**
 * ~5.2.0
 *
 * Means:
 *
 * >=5.2.0 <5.3.0
 */
function satisfiesTilde(
  version: Version,
  minimum?: Version,
): boolean {
  if (!minimum) {
    return false;
  }

  const lowerBound =
    compareVersions(
      version,
      minimum,
    ) >= 0;

  const upperBound = {
    major: minimum.major,
    minor: minimum.minor + 1,
    patch: 0,
  };

  return (
    lowerBound &&
    compareVersions(
      version,
      upperBound,
    ) < 0
  );
}

/**
 * Parse a single comparator.
 */
function parseComparator(
  value: string,
): VersionComparator {
  if (value.startsWith('>=')) {
    return {
      operator: '>=',
      version: parseVersion(
        value.substring(2),
      ),
    };
  }

  if (value.startsWith('<=')) {
    return {
      operator: '<=',
      version: parseVersion(
        value.substring(2),
      ),
    };
  }

  if (value.startsWith('>')) {
    return {
      operator: '>',
      version: parseVersion(
        value.substring(1),
      ),
    };
  }

  if (value.startsWith('<')) {
    return {
      operator: '<',
      version: parseVersion(
        value.substring(1),
      ),
    };
  }

  if (value.startsWith('=')) {
    return {
      operator: '=',
      version: parseVersion(
        value.substring(1),
      ),
    };
  }

  return {
    operator: '=',
    version: parseVersion(value),
  };
}

/**
 * Compare a version against a comparator.
 */
function compareWithComparator(
  version: Version,
  comparator: VersionComparator,
): boolean {
  const result = compareVersions(
    version,
    comparator.version,
  );

  switch (comparator.operator) {
    case '>':
      return result > 0;

    case '>=':
      return result >= 0;

    case '<':
      return result < 0;

    case '<=':
      return result <= 0;

    case '=':
      return result === 0;

    default:
      return false;
  }
}

