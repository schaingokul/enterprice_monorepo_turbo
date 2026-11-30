
import type {
  NavigationUpdatePlan,
  NavigationNodeReference,
} from '../../configuration/NavigationUpdatePlan';

export interface ReconcilerRoute {
  readonly key?: string;
  readonly name: string;
  readonly params?: object;
  readonly state?: ReconcilerNavigationState;
}

export interface ReconcilerNavigationState {
  readonly key?: string;
  readonly index: number;
  readonly routeNames: readonly string[];
  readonly routes: readonly ReconcilerRoute[];
  readonly type?: string;
  readonly stale?: boolean;
  readonly [key: string]: unknown;
}

export interface NavigationReconciliationOptions {
  /**
   * Root navigator name used by NavigationTreeDiffer.
   *
   * React Navigation root state starts with the root
   * navigator's child route, so this segment is removed
   * when matching tree paths against runtime paths.
   */
  readonly rootNavigatorName: string;
}

export interface NavigationReconciliationResult {
  readonly state: ReconcilerNavigationState;
  readonly changed: boolean;
  readonly removedPaths: readonly string[];
  readonly addedPaths: readonly string[];
  readonly preservedActiveRoute: boolean;
}

export class NavigationStateReconciler {

  constructor(
    private readonly options: NavigationReconciliationOptions,
  ) {
    if (!options.rootNavigatorName?.trim()) {
      throw new Error(
        '[NavigationStateReconciler] Root navigator name is required.',
      );
    }
  }

  /**
   * Reconcile React Navigation state against a new tree.
   *
   * This method returns a new state and never mutates
   * the supplied state.
   */
  reconcile(
    state: ReconcilerNavigationState,
    update: NavigationUpdatePlan,
  ): NavigationReconciliationResult {
    this.validateState(state);

    const removedPaths = update.removed.map(
      reference => this.toRuntimePath(reference),
    );

    const addedPaths = update.added.map(
      reference => this.toRuntimePath(reference),
    );

    const result = this.reconcileNavigator(
      state,
      [],
      removedPaths,
      addedPaths,
    );

    return Object.freeze({
      state: result.state,
      changed: result.changed,
      removedPaths: Object.freeze(
        removedPaths.map(path => path.join('/')),
      ),
      addedPaths: Object.freeze(
        addedPaths.map(path => path.join('/')),
      ),
      preservedActiveRoute: true,
    });
  }

  // --------------------------------------------------
  // PATH RESOLUTION
  // --------------------------------------------------

  private toRuntimePath(
    reference: NavigationNodeReference,
  ): readonly string[] {
    const path = [...reference.path];

    if (path[0] !== this.options.rootNavigatorName) {
      throw new Error(
        `[NavigationStateReconciler] Unexpected tree path root: "${path[0]}".`,
      );
    }

    return Object.freeze(path.slice(1));
  }

  // --------------------------------------------------
  // NAVIGATOR RECONCILIATION
  // --------------------------------------------------

  private reconcileNavigator(
    state: ReconcilerNavigationState,
    parentPath: readonly string[],
    removedPaths: readonly (readonly string[])[],
    addedPaths: readonly (readonly string[])[],
  ): {
    state: ReconcilerNavigationState;
    changed: boolean;
  } {
    const activeRoute = state.routes[state.index];

    if (!activeRoute) {
      throw new Error(
        '[NavigationStateReconciler] Active route is unavailable.',
      );
    }

    const nextRoutes: ReconcilerRoute[] = [];

    let changed = false;

    for (const route of state.routes) {
      const routePath = [...parentPath, route.name];

      if (this.isExactPathRemoved(routePath, removedPaths)) {
        if (route.key === activeRoute.key) {
          throw new Error(
            `[NavigationStateReconciler] Cannot remove active route "${route.name}".`,
          );
        }

        changed = true;
        continue;
      }

      let nextRoute = route;

      if (route.state) {
        const nestedResult = this.reconcileNavigator(
          route.state,
          routePath,
          removedPaths,
          addedPaths,
        );

        if (nestedResult.changed) {
          nextRoute = {
            ...route,
            state: nestedResult.state,
          };

          changed = true;
        }
      }

      nextRoutes.push(nextRoute);
    }

    if (nextRoutes.length === 0) {
      throw new Error(
        '[NavigationStateReconciler] Cannot leave a navigator without routes.',
      );
    }

    // Preserve the original active route by key.
    // If keys are unavailable, fall back to route identity
    // within this navigator.
    const nextActiveIndex = this.findActiveIndex(
      nextRoutes,
      activeRoute,
    );

    if (nextActiveIndex < 0) {
      throw new Error(
        '[NavigationStateReconciler] Could not preserve the active route.',
      );
    }

    // Keep configured route names synchronized with
    // added and removed tree nodes.
    const nextRouteNames = this.reconcileRouteNames(
      state.routeNames,
      parentPath,
      removedPaths,
      addedPaths,
    );

    if (!this.arraysEqual(state.routeNames, nextRouteNames)) {
      changed = true;
    }

    if (nextActiveIndex !== state.index) {
      changed = true;
    }

    if (!changed) {
      return {
        state,
        changed: false,
      };
    }

    return {
      state: {
        ...state,
        routes: nextRoutes,
        index: nextActiveIndex,
        routeNames: nextRouteNames,
      },
      changed: true,
    };
  }

  // --------------------------------------------------
  // ACTIVE ROUTE PRESERVATION
  // --------------------------------------------------

  private findActiveIndex(
    routes: readonly ReconcilerRoute[],
    originalActiveRoute: ReconcilerRoute,
  ): number {
    if (originalActiveRoute.key) {
      return routes.findIndex(
        route => route.key === originalActiveRoute.key,
      );
    }

    return routes.findIndex(
      route => route.name === originalActiveRoute.name,
    );
  }

  // --------------------------------------------------
  // ROUTE NAME RECONCILIATION
  // --------------------------------------------------

  private reconcileRouteNames(
    currentNames: readonly string[],
    parentPath: readonly string[],
    removedPaths: readonly (readonly string[])[],
    addedPaths: readonly (readonly string[])[],
  ): readonly string[] {
    const nextNames = new Set(currentNames);

    for (const path of removedPaths) {
      if (path.length !== parentPath.length + 1) {
        continue;
      }

      if (this.matchesPrefix(path, parentPath)) {
        nextNames.delete(path[path.length - 1]);
      }
    }

    for (const path of addedPaths) {
      if (path.length !== parentPath.length + 1) {
        continue;
      }

      if (this.matchesPrefix(path, parentPath)) {
        nextNames.add(path[path.length - 1]);
      }
    }

    return Object.freeze([...nextNames]);
  }

  // --------------------------------------------------
  // PATH UTILITIES
  // --------------------------------------------------

  private isExactPathRemoved(
    path: readonly string[],
    removedPaths: readonly (readonly string[])[],
  ): boolean {
    return removedPaths.some(
      removedPath => this.pathsEqual(path, removedPath),
    );
  }

  private matchesPrefix(
    path: readonly string[],
    prefix: readonly string[],
  ): boolean {
    return (
      prefix.length <= path.length &&
      prefix.every(
        (segment, index) => path[index] === segment,
      )
    );
  }

  private pathsEqual(
    first: readonly string[],
    second: readonly string[],
  ): boolean {
    return (
      first.length === second.length &&
      first.every(
        (segment, index) => segment === second[index],
      )
    );
  }

  private arraysEqual(
    first: readonly string[],
    second: readonly string[],
  ): boolean {
    return (
      first.length === second.length &&
      first.every((value, index) => value === second[index])
    );
  }

  // --------------------------------------------------
  // STATE VALIDATION
  // --------------------------------------------------

  private validateState(
    state: ReconcilerNavigationState,
  ): void {
    if (!state || !Array.isArray(state.routes)) {
      throw new Error(
        '[NavigationStateReconciler] Invalid navigation state.',
      );
    }

    if (
      !Number.isInteger(state.index) ||
      state.index < 0 ||
      state.index >= state.routes.length
    ) {
      throw new Error(
        '[NavigationStateReconciler] Invalid active route index.',
      );
    }

    if (!Array.isArray(state.routeNames)) {
      throw new Error(
        '[NavigationStateReconciler] Invalid route names.',
      );
    }

    const routeNames = new Set<string>();

    for (const route of state.routes) {
      if (!route || typeof route.name !== 'string') {
        throw new Error(
          '[NavigationStateReconciler] Invalid route entry.',
        );
      }

      if (routeNames.has(route.name)) {
        throw new Error(
          `[NavigationStateReconciler] Duplicate route "${route.name}" in state.`,
        );
      }

      routeNames.add(route.name);

      if (route.state) {
        this.validateState(route.state);
      }
    }
  }
}
