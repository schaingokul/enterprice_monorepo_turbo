import type { Navigator } from './Navigator';

/**
 * Root navigation tree configuration.
 *
 * Defines the root navigator and optional linking configuration
 * for an application.
 */

/**
 * Application-level deep linking configuration.
 */
export interface NavigationLinkingConfiguration {
  readonly enabled: boolean;

  /**
   * Accepted URL prefixes.
   * Example:
   * - myapp://
   * - https://example.com
   */
  readonly prefixes?: readonly string[];
}

export interface NavigationTree {
  name?: string;
  root: Navigator;

  linking?: NavigationLinkingConfiguration;
}