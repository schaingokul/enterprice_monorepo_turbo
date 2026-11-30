
/**
 * Version Resolver
 *
 * Responsible for selecting the best compatible adapter
 * for a provider and version.
 *
 * Example:
 *
 * Provider: redux
 * Version: 5.2.1
 *
 * Registered adapters:
 * - ReduxV4Adapter -> >=4.0.0 <5.0.0
 * - ReduxV5Adapter -> >=5.0.0 <6.0.0
 *
 * Result:
 * - ReduxV5Adapter
 *
 * The resolver does not create adapters.
 * It only selects one from the supplied candidates.
 */

import {
  AdapterMetadata,
} from './AdapterMetadata';

import {
  Version,
  parseVersion,
} from './Version';

import {
  CompatibilityChecker,
  CompatibilityResult,
} from './CompatibilityChecker';

export interface AdapterCandidate<TAdapter = unknown> {
  /**
   * Adapter metadata used for compatibility resolution.
   */
  readonly metadata: AdapterMetadata;

  /**
   * Actual adapter instance.
   */
  readonly adapter: TAdapter;
}

export interface VersionResolutionResult<
  TAdapter = unknown,
> {
  /**
   * Whether an adapter was successfully resolved.
   */
  readonly resolved: boolean;

  /**
   * Selected adapter.
   */
  readonly adapter?: TAdapter;

  /**
   * Metadata of the selected adapter.
   */
  readonly metadata?: AdapterMetadata;

  /**
   * Provider name.
   */
  readonly provider: string;

  /**
   * Installed/provider version.
   */
  readonly version: Version;

  /**
   * Compatibility result used for selection.
   */
  readonly compatibility?: CompatibilityResult;

  /**
   * Reason when resolution fails.
   */
  readonly reason?: string;
}

export class VersionResolver {
  private readonly compatibilityChecker: CompatibilityChecker;

  constructor(
    compatibilityChecker: CompatibilityChecker,
  ) {
    this.compatibilityChecker =
      compatibilityChecker;
  }

  /**
   * Resolve the best compatible adapter.
   */
  resolve<TAdapter>(
    provider: string,
    providerVersion: string | Version,
    candidates: AdapterCandidate<TAdapter>[],
  ): VersionResolutionResult<TAdapter> {
    const version =
      typeof providerVersion === 'string'
        ? parseVersion(providerVersion)
        : providerVersion;

    /**
     * Only consider adapters belonging to the
     * requested provider.
     */
    const providerCandidates =
      candidates.filter(
        candidate =>
          candidate.metadata.provider === provider &&
          candidate.metadata.enabled !== false,
      );

    if (providerCandidates.length === 0) {
      return {
        resolved: false,
        provider,
        version,
        reason:
          `No adapters registered for provider "${provider}".`,
      };
    }

    /**
     * Evaluate compatibility for every candidate.
     */
    const compatibleCandidates =
      providerCandidates
        .map(candidate => ({
          candidate,
          compatibility:
            this.compatibilityChecker.check(
              version,
              candidate.metadata,
            ),
        }))
        .filter(
          result =>
            result.compatibility.compatible,
        );

    if (compatibleCandidates.length === 0) {
      return {
        resolved: false,
        provider,
        version,
        reason:
          `No compatible adapter found for ` +
          `${provider}@${this.versionString(version)}.`,
      };
    }

    /**
     * Sort candidates by:
     *
     * 1. Adapter priority
     * 2. Specificity of supported range
     * 3. Adapter version
     *
     * This gives deterministic adapter selection.
     */
    compatibleCandidates.sort(
      (left, right) => {
        const priorityDifference =
          (right.candidate.metadata.priority ?? 0) -
          (left.candidate.metadata.priority ?? 0);

        if (priorityDifference !== 0) {
          return priorityDifference;
        }

        const specificityDifference =
          this.getSpecificity(
            right.candidate.metadata,
          ) -
          this.getSpecificity(
            left.candidate.metadata,
          );

        if (specificityDifference !== 0) {
          return specificityDifference;
        }

        return this.compareAdapterVersions(
          right.candidate.metadata.adapterVersion,
          left.candidate.metadata.adapterVersion,
        );
      },
    );

    const selected =
      compatibleCandidates[0];

    return {
      resolved: true,
      adapter: selected.candidate.adapter,
      metadata: selected.candidate.metadata,
      provider,
      version,
      compatibility:
        selected.compatibility,
      reason:
        `Resolved adapter "${selected.candidate.metadata.id}" ` +
        `for ${provider}@${this.versionString(version)}.`,
    };
  }

  /**
   * Resolve only metadata.
   *
   * Useful for registries that want to determine the
   * selected adapter before creating/initializing it.
   */
  resolveMetadata(
    provider: string,
    providerVersion: string | Version,
    candidates: AdapterMetadata[],
  ): VersionResolutionResult<AdapterMetadata> {
    const adapterCandidates =
      candidates.map(metadata => ({
        metadata,
        adapter: metadata,
      }));

    return this.resolve(
      provider,
      providerVersion,
      adapterCandidates,
    );
  }

  /**
   * Calculate a basic specificity score.
   *
   * Exact ranges are more specific than broad ranges.
   * This is intentionally simple for the first version.
   */
  private getSpecificity(
    metadata: AdapterMetadata,
  ): number {
    return metadata.supportedVersions.reduce(
      (score, range) => {
        switch (range.operator) {
          case 'exact':
            return score + 100;

          case 'caret':
            return score + 80;

          case 'tilde':
            return score + 90;

          case 'greaterOrEqual':
          case 'lessOrEqual':
          case 'greater':
          case 'less':
            return score + 50;

          case 'any':
            return score;

          default:
            return score;
        }
      },
      0,
    );
  }

  /**
   * Compare adapter implementation versions.
   *
   * Adapter versions are expected to follow semantic
   * versioning.
   */
  private compareAdapterVersions(
    left: string,
    right: string,
  ): number {
    try {
      const leftVersion =
        parseVersion(left);

      const rightVersion =
        parseVersion(right);

      if (
        leftVersion.major !==
        rightVersion.major
      ) {
        return (
          leftVersion.major -
          rightVersion.major
        );
      }

      if (
        leftVersion.minor !==
        rightVersion.minor
      ) {
        return (
          leftVersion.minor -
          rightVersion.minor
        );
      }

      return (
        leftVersion.patch -
        rightVersion.patch
      );
    } catch {
      /**
       * Invalid adapter versions should not crash
       * the resolver. Keep deterministic ordering.
       */
      return left.localeCompare(right);
    }
  }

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

