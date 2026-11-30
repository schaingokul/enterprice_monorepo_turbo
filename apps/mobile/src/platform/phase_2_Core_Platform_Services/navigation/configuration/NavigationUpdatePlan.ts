
import type { NavigationNode } from '../models';

/**
 * Classification of a navigation configuration change.
 */
export type NavigationChangeType =
  | 'added'
  | 'updated'
  | 'removed'
  | 'unchanged';

/**
 * Identifies a navigation node using its complete
 * hierarchical location.
 */
export interface NavigationNodeReference {
  readonly name: string;

  readonly type: NavigationNode['type'];

  /**
   * Example:
   * ['HRMSRoot', 'MainTabs', 'HomeStack', 'Dashboard']
   */
  readonly path: readonly string[];
}

/**
 * Describes the differences between two configuration versions.
 */
export interface NavigationUpdatePlan {
  readonly previousVersion: number;

  readonly nextVersion: number;

  readonly added: readonly NavigationNodeReference[];

  readonly updated: readonly NavigationNodeReference[];

  readonly removed: readonly NavigationNodeReference[];

  readonly unchanged: readonly NavigationNodeReference[];
}

/**
 * Result returned after a configuration update.
 */
export interface NavigationUpdateResult {
  readonly previousVersion: number;

  readonly currentVersion: number;

  readonly addedRoutes: readonly string[];

  readonly updatedRoutes: readonly string[];

  readonly removedRoutes: readonly string[];

  readonly currentRoutePreserved: boolean;

  readonly navigationStatePreserved: boolean;
}
