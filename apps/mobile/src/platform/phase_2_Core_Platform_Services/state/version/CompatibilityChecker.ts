
/**
 * Compatibility Checker
 *
 * Responsible for determining whether a provider version
 * is compatible with an adapter.
 *
 * Responsibilities:
 * - Check a version against adapter-supported ranges
 * - Check exact-version requirements
 * - Support compatibility configuration
 *
 * Non-responsibilities:
 * - Selecting an adapter
 * - Creating an adapter
 * - Registering an adapter
 */

import {
  Version,
  parseVersion,
} from './Version';

import {
  VersionRange,
  parseVersionRange,
  satisfiesVersion,
} from './VersionRange';

import {
  AdapterMetadata,
} from './AdapterMetadata';

import {
  StateCompatibilityConfig,
} from '../config/StateCompatibilityConfig';

export interface CompatibilityResult {
  /**
   * Whether the provider version is compatible.
   */
  readonly compatible: boolean;

  /**
   * Provider version that was checked.
   */
  readonly providerVersion: Version;

  /**
   * Matching supported range, if one exists.
   */
  readonly matchedRange?: VersionRange;

  /**
   * Human-readable reason.
   */
  readonly reason?: string;
}

export class CompatibilityChecker {
  private readonly config: StateCompatibilityConfig;

  constructor(
    config: StateCompatibilityConfig = {},
  ) {
    this.config = config;
  }

  /**
   * Check whether a provider version is compatible
   * with an adapter.
   */
  check(
    providerVersion: string | Version,
    metadata: AdapterMetadata,
  ): CompatibilityResult {
    const version =
      typeof providerVersion === 'string'
        ? parseVersion(providerVersion)
        : providerVersion;

    /**
     * Disabled adapters are never compatible.
     */
    if (metadata.enabled === false) {
      return {
        compatible: false,
        providerVersion: version,
        reason: `Adapter "${metadata.id}" is disabled.`,
      };
    }

    /**
     * Adapter must have at least one supported version range.
     */
    if (
      !metadata.supportedVersions ||
      metadata.supportedVersions.length === 0
    ) {
      return {
        compatible: false,
        providerVersion: version,
        reason:
          `Adapter "${metadata.id}" does not declare ` +
          'any supported versions.',
      };
    }

    /**
     * Exact version mode.
     *
     * When enabled, the provider version must exactly
     * match one of the adapter's supported versions.
     */
    if (
      this.config.requireExactVersion === true
    ) {
      const exactMatch =
        metadata.supportedVersions.find(
          range =>
            this.isExactRangeMatch(
              version,
              range,
            ),
        );

      if (exactMatch) {
        return {
          compatible: true,
          providerVersion: version,
          matchedRange: exactMatch,
          reason:
            'Provider version exactly matches the adapter range.',
        };
      }

      return {
        compatible: false,
        providerVersion: version,
        reason:
          `Provider version ${this.versionString(version)} ` +
          `does not exactly match adapter "${metadata.id}".`,
      };
    }

    /**
     * Normal range-based compatibility check.
     */
    const matchedRange =
      metadata.supportedVersions.find(
        range =>
          satisfiesVersion(
            version,
            range,
          ),
      );

    if (matchedRange) {
      return {
        compatible: true,
        providerVersion: version,
        matchedRange,
        reason:
          `Provider version ${this.versionString(version)} ` +
          `satisfies ${matchedRange.raw}.`,
      };
    }

    return {
      compatible: false,
      providerVersion: version,
      reason:
        `Provider version ${this.versionString(version)} ` +
        `is not supported by adapter "${metadata.id}".`,
    };
  }

  /**
   * Convenience method when only a boolean result is required.
   */
  isCompatible(
    providerVersion: string | Version,
    metadata: AdapterMetadata,
  ): boolean {
    return this.check(
      providerVersion,
      metadata,
    ).compatible;
  }

  /**
   * Find the first compatible range.
   */
  findMatchingRange(
    providerVersion: string | Version,
    metadata: AdapterMetadata,
  ): VersionRange | undefined {
    return this.check(
      providerVersion,
      metadata,
    ).matchedRange;
  }

  /**
   * Check whether the supplied version exactly matches
   * an exact version range.
   */
  private isExactRangeMatch(
    version: Version,
    range: VersionRange,
  ): boolean {
    /**
     * A range such as ^5.0.0 is not considered an
     * exact version match.
     */
    if (
      range.operator !== 'exact' ||
      !range.version
    ) {
      return false;
    }

    return (
      version.major === range.version.major &&
      version.minor === range.version.minor &&
      version.patch === range.version.patch
    );
  }

  /**
   * Convert a Version object into a readable string.
   */
  private versionString(
    version: Version,
  ): string {
    const prerelease = version.prerelease
      ? `-${version.prerelease}`
      : '';

    return (
      `${version.major}.` +
      `${version.minor}.` +
      `${version.patch}` +
      prerelease
    );
  }
}

