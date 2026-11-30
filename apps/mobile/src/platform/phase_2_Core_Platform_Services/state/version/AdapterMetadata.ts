
/**
 * Adapter Metadata
 *
 * Describes the capabilities and compatibility information
 * of a State or Effect adapter.
 *
 * This metadata is consumed by:
 *
 * - Adapter Registry
 * - Version Resolver
 * - Compatibility Checker
 *
 * It contains no implementation logic.
 */

import { VersionRange } from './VersionRange';

export type AdapterType =
  | 'state'
  | 'effect';

export interface AdapterMetadata {
  /**
   * Unique adapter identifier.
   *
   * Examples:
   * - redux-v4
   * - redux-v5
   * - redux-saga-v1
   * - context
   */
  readonly id: string;

  /**
   * Adapter display name.
   */
  readonly name: string;

  /**
   * Adapter category.
   */
  readonly type: AdapterType;

  /**
   * Provider name.
   *
   * Examples:
   * - redux
   * - redux-saga
   * - context
   */
  readonly provider: string;

  /**
   * Adapter implementation version.
   *
   * Example:
   *
   * '1.0.0'
   *
   * This is the version of our adapter itself,
   * not necessarily the provider version.
   */
  readonly adapterVersion: string;

  /**
   * Provider versions supported by this adapter.
   *
   * Example:
   *
   * Redux V4 adapter:
   *
   * [
   *   {
   *     raw: '>=4.0.0 <5.0.0',
   *     ...
   *   }
   * ]
   */
  readonly supportedVersions: VersionRange[];

  /**
   * Adapter priority.
   *
   * Higher priority adapters are preferred when
   * multiple adapters support the same provider version.
   */
  readonly priority?: number;

  /**
   * Whether this adapter is enabled.
   */
  readonly enabled?: boolean;

  /**
   * Optional adapter description.
   */
  readonly description?: string;

  /**
   * Optional adapter-specific capabilities.
   *
   * Example:
   *
   * {
   *   middleware: true,
   *   devTools: true,
   *   persistence: true
   * }
   */
  readonly capabilities?: Record<
    string,
    boolean
  >;
}

