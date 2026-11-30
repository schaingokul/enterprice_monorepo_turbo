
import type {
  NavigationNodeReference,
  NavigationUpdatePlan,
} from './NavigationUpdatePlan';

/**
 * Current navigation runtime information required
 * for configuration compatibility checks.
 *
 * The path must contain the active route hierarchy:
 * [HRMSRoot, MainTabs, HomeStack, EmployeeDetails]
 */
export interface NavigationCompatibilityContext {
  readonly currentRoutePath: readonly string[];

  /**
   * Optional additional active paths for nested or
   * independently maintained navigation state.
   */
  readonly activeRoutePaths?: readonly (
    readonly string[]
  )[];

  /**
   * Whether the adapter successfully obtained the
   * current navigation state.
   */
  readonly navigationStateAvailable: boolean;
}

/**
 * Reasons why an update may not preserve navigation state.
 */
export type NavigationCompatibilityIssueCode =
  | 'NAVIGATION_STATE_UNAVAILABLE'
  | 'CURRENT_ROUTE_REMOVED'
  | 'ACTIVE_NAVIGATOR_REMOVED'
  | 'ACTIVE_ROUTE_REMOVED'
  | 'ACTIVE_ROUTE_IDENTITY_CHANGED';

/**
 * Compatibility issue.
 */
export interface NavigationCompatibilityIssue {
  readonly code: NavigationCompatibilityIssueCode;

  readonly message: string;

  readonly path: readonly string[];
}

/**
 * Compatibility decision.
 */
export type NavigationCompatibilityStatus =
  | 'compatible'
  | 'requires-fallback'
  | 'unknown';

/**
 * Result of the compatibility check.
 */
export interface NavigationCompatibilityResult {
  readonly status: NavigationCompatibilityStatus;

  readonly currentRoutePreserved: boolean;

  /**
   * Whether the known active route hierarchy remains valid.
   *
   * This does not guarantee that the underlying adapter
   * has successfully preserved its complete navigation state.
   */
  readonly navigationStateCompatible: boolean;

  /**
   * True when the currently active screen component changes.
   * The screen may remount even when navigation state survives.
   */
  readonly currentScreenComponentUpdated: boolean;

  readonly issues: readonly NavigationCompatibilityIssue[];

  /**
   * The active route path, if it remains present.
   */
  readonly preservedRoutePath?: readonly string[];
}

/**
 * Determines whether the active navigation state is compatible
 * with an incoming navigation configuration.
 */
export class NavigationCompatibilityChecker {
  /**
   * Evaluate the current navigation state against an update plan.
   */
  check(
    plan: NavigationUpdatePlan,
    context: NavigationCompatibilityContext,
  ): NavigationCompatibilityResult {
    const issues: NavigationCompatibilityIssue[] = [];

    if (!context.navigationStateAvailable) {
      return {
        status: 'unknown',
        currentRoutePreserved: false,
        navigationStateCompatible: false,
        currentScreenComponentUpdated: false,
        issues: [
          {
            code: 'NAVIGATION_STATE_UNAVAILABLE',
            message:
              'Current navigation state could not be obtained from the navigation adapter.',
            path: context.currentRoutePath,
          },
        ],
      };
    }

    const removedNodes = this.createPathMap(plan.removed);

    const updatedNodes = this.createPathMap(plan.updated);

    const currentPath = context.currentRoutePath;

    if (currentPath.length === 0) {
      return {
        status: 'unknown',
        currentRoutePreserved: false,
        navigationStateCompatible: false,
        currentScreenComponentUpdated: false,
        issues: [
          {
            code: 'NAVIGATION_STATE_UNAVAILABLE',
            message: 'Current navigation route path is empty.',
            path: [],
          },
        ],
      };
    }

    // Check every node in the active hierarchy.
    for (let index = 0; index < currentPath.length; index++) {
      const activePath = currentPath.slice(0, index + 1);

      const removedNode = removedNodes.get(
        this.getIdentity(activePath),
      );

      if (!removedNode) {
        continue;
      }

      const isCurrentRoute =
        index === currentPath.length - 1;

      const isNavigator =
        removedNode.type === 'navigator';

      issues.push({
        code: isCurrentRoute
          ? 'CURRENT_ROUTE_REMOVED'
          : isNavigator
            ? 'ACTIVE_NAVIGATOR_REMOVED'
            : 'ACTIVE_ROUTE_REMOVED',

        message: isCurrentRoute
          ? `The current screen "${removedNode.name}" was removed.`
          : isNavigator
            ? `An active navigator "${removedNode.name}" was removed.`
            : `An active route "${removedNode.name}" was removed.`,

        path: activePath,
      });
    }

    // Check additional active paths.
    for (const activePath of context.activeRoutePaths ?? []) {
      for (let index = 0; index < activePath.length; index++) {
        const path = activePath.slice(0, index + 1);

        const removedNode = removedNodes.get(
          this.getIdentity(path),
        );

        if (!removedNode) {
          continue;
        }

        issues.push({
          code:
            removedNode.type === 'navigator'
              ? 'ACTIVE_NAVIGATOR_REMOVED'
              : 'ACTIVE_ROUTE_REMOVED',

          message:
            `An active navigation node "${removedNode.name}" was removed.`,

          path,
        });
      }
    }

    const currentRoutePreserved = !this.hasRemovedPath(
      currentPath,
      removedNodes,
    );

    const currentScreenComponentUpdated =
      updatedNodes.has(this.getIdentity(currentPath));

    const navigationStateCompatible =
      currentRoutePreserved &&
      !(context.activeRoutePaths ?? []).some(path =>
        this.hasRemovedPath(path, removedNodes),
      );

    return {
      status: navigationStateCompatible
        ? 'compatible'
        : 'requires-fallback',

      currentRoutePreserved,

      navigationStateCompatible,

      currentScreenComponentUpdated,

      issues: Object.freeze(issues),

      preservedRoutePath: currentRoutePreserved
        ? Object.freeze([...currentPath])
        : undefined,
    };
  }

  /**
   * Create a lookup map using complete hierarchical paths.
   */
  private createPathMap(
    references: readonly NavigationNodeReference[],
  ): Map<string, NavigationNodeReference> {
    const result = new Map<
      string,
      NavigationNodeReference
    >();

    for (const reference of references) {
      result.set(
        this.getIdentity(reference.path),
        reference,
      );
    }

    return result;
  }

  /**
   * Determine whether any node in a route path was removed.
   */
  private hasRemovedPath(
    path: readonly string[],
    removedNodes: Map<string, NavigationNodeReference>,
  ): boolean {
    for (let index = 0; index < path.length; index++) {
      if (
        removedNodes.has(
          this.getIdentity(path.slice(0, index + 1)),
        )
      ) {
        return true;
      }
    }

    return false;
  }

  /**
   * Generate a stable identity from a navigation path.
   */
  private getIdentity(path: readonly string[]): string {
    return JSON.stringify(path);
  }
}
