
import type { NavigationTree } from '../models';

/**
 * Represents one committed navigation configuration version.
 *
 * A snapshot identifies the configuration currently
 * associated with the navigation runtime.
 */
export interface NavigationConfigurationSnapshot {
  /**
   * Monotonically increasing configuration version.
   */
  readonly version: number;

  /**
   * Navigation tree belonging to this version.
   */
  readonly tree: NavigationTree;
}

/**
 * Creates a configuration snapshot.
 */
export function createNavigationConfigurationSnapshot(
  tree: NavigationTree,
  version: number,
): NavigationConfigurationSnapshot {
  if (!Number.isInteger(version) || version < 1) {
    throw new Error(
      '[NavigationConfigurationSnapshot] Invalid configuration version.',
    );
  }

  if (!tree?.root) {
    throw new Error(
      '[NavigationConfigurationSnapshot] Navigation tree root is missing.',
    );
  }

  return Object.freeze({
    version,
    tree,
  });
}
