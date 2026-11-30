
import type {
  NavigationState,
} from '@react-navigation/native';

import {
  navigationRef,
} from '../../services/NavigationRef';

import type {
  NavigationStateAdapter,
  NavigationStateRouteIdentity,
} from './NavigationStateAdapter';

import {
  createNavigationStateSnapshot,
  type NavigationStateSnapshot,
} from '../../state/NavigationStateSnapshot';

import type {
  NavigationStateReconciliationContext,
} from '../../state/NavigationStateReconciler';

interface StateRoute {
  readonly key: string;
  readonly name: string;
  readonly params?: object;
  readonly state?: StateNode;
}

interface StateNode {
  readonly key?: string;
  readonly index: number;
  readonly routeNames: readonly string[];
  readonly routes: readonly StateRoute[];
  readonly type?: string;
}

interface ReconciliationOutput {
  readonly state: StateNode;
  readonly changed: boolean;
}

export class ReactNavigationStateAdapter
  implements NavigationStateAdapter<NavigationState>
{
  // --------------------------------------------------
  // STATE AVAILABILITY
  // --------------------------------------------------

  isStateAvailable(): boolean {
    return navigationRef.isReady() &&
      navigationRef.getRootState() !== undefined;
  }

  // --------------------------------------------------
  // ROOT STATE
  // --------------------------------------------------

  getRootState(): NavigationState | undefined {
    if (!this.isStateAvailable()) {
      return undefined;
    }

    return navigationRef.getRootState();
  }

  // --------------------------------------------------
  // CURRENT ROUTE IDENTITY
  // --------------------------------------------------

  getCurrentRouteIdentity():
    | NavigationStateRouteIdentity
    | undefined {
    const rootState = this.getRootState();

    if (!rootState) {
      return undefined;
    }

    const routePath: string[] = [];
    const activeNavigatorPath: string[] = [];

    let currentState: StateNode = rootState as StateNode;
    let activeRoute: StateRoute | undefined;

    while (currentState) {
      const index = currentState.index;

      if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= currentState.routes.length
      ) {
        return undefined;
      }

      activeRoute = currentState.routes[index];

      if (!activeRoute) {
        return undefined;
      }

      routePath.push(activeRoute.name);

      if (activeRoute.state) {
        activeNavigatorPath.push(activeRoute.name);
        currentState = activeRoute.state;
      } else {
        break;
      }
    }

    if (!activeRoute) {
      return undefined;
    }

    return Object.freeze({
      routeName: activeRoute.name,
      routeKey: activeRoute.key,
      routePath: Object.freeze([...routePath]),
      activeNavigatorPath: Object.freeze([
        ...activeNavigatorPath,
      ]),
      params: activeRoute.params,
    });
  }

  // --------------------------------------------------
  // SNAPSHOT CAPTURE
  // --------------------------------------------------

  captureSnapshot(
    configurationVersion: number,
  ): NavigationStateSnapshot<NavigationState> | undefined {
    const state = this.getRootState();
    const identity = this.getCurrentRouteIdentity();

    if (!state || !identity) {
      return undefined;
    }

    return createNavigationStateSnapshot({
      state,
      configurationVersion,
      currentRouteName: identity.routeName,
      currentRoutePath: identity.routePath,
      activeNavigatorPath: identity.activeNavigatorPath,
      currentRouteParams: identity.params,
    });
  }

  // --------------------------------------------------
  // ACTIVE ROUTE VALIDATION
  // --------------------------------------------------

  isActiveRouteValid(state: NavigationState): boolean {
    const current = state as StateNode;

    if (
      !current.routes.length ||
      current.index < 0 ||
      current.index >= current.routes.length
    ) {
      return false;
    }

    const activeRoute = current.routes[current.index];

    if (!activeRoute) {
      return false;
    }

    if (activeRoute.state) {
      return this.isActiveRouteValid(
        activeRoute.state as NavigationState,
      );
    }

    return true;
  }

  // --------------------------------------------------
  // ROUTE NAME EXTRACTION
  // --------------------------------------------------

  getRouteNames(state: NavigationState): readonly string[] {
    const names: string[] = [];

    const visit = (node: StateNode): void => {
      for (const route of node.routes) {
        names.push(route.name);

        if (route.state) {
          visit(route.state);
        }
      }
    };

    visit(state as StateNode);

    return Object.freeze(names);
  }

  // --------------------------------------------------
  // STATE RECONCILIATION
  // --------------------------------------------------

  reconcileState(
    state: NavigationState,
    context: NavigationStateReconciliationContext,
  ): NavigationState {
    const removedPaths = context.update.removed.map(
      reference => this.normalizeTreePath(reference.path),
    );

    const addedPaths = context.update.added.map(
      reference => this.normalizeTreePath(reference.path),
    );

    const result = this.reconcileNavigator(
      state as StateNode,
      removedPaths,
      addedPaths,
      [],
    );

    if (!this.isActiveRouteValid(result.state as NavigationState)) {
      throw new Error(
        '[ReactNavigationStateAdapter] Reconciled navigation state is invalid.',
      );
    }

    return result.state as NavigationState;
  }

  // --------------------------------------------------
  // INTERNAL PATH NORMALIZATION
  // --------------------------------------------------

  /**
   * TreeDiffer paths include the root navigator name.
   *
   * React Navigation root state paths begin with the
   * first route inside the root navigator.
   *
   * Example:
   * Tree:  HRMSRoot/MainTabs/HomeStack/Dashboard
   * State: MainTabs/HomeStack/Dashboard
   */
  private normalizeTreePath(
    path: readonly string[],
  ): readonly string[] {
    return path.length > 1
      ? path.slice(1)
      : path;
  }

  // --------------------------------------------------
  // INTERNAL STATE RECONCILIATION
  // --------------------------------------------------

  private reconcileNavigator(
    state: StateNode,
    removedPaths: readonly (readonly string[])[],
    addedPaths: readonly (readonly string[])[],
    parentPath: readonly string[],
  ): ReconciliationOutput {
    const originalActiveRoute = state.routes[state.index];

    let changed = false;

    const nextRoutes: StateRoute[] = [];

    for (const route of state.routes) {
      const routePath = [...parentPath, route.name];

      const shouldRemove = removedPaths.some(
        removedPath =>
          this.pathsEqual(removedPath, routePath),
      );

      if (shouldRemove) {
        changed = true;
        continue;
      }

      let nextRoute = route;

      if (route.state) {
        const nestedResult = this.reconcileNavigator(
          route.state,
          removedPaths,
          addedPaths,
          routePath,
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

    // Reconcile configured route names even when none of the
    // currently materialized routes needed removal. This is how
    // newly added routes become visible to the router.
    const removedImmediateNames = new Set(
      removedPaths
        .filter(path =>
          path.length === parentPath.length + 1 &&
          this.matchesPathPrefix(path, parentPath),
        )
        .map(path => path[path.length - 1]),
    );

    const addedImmediateNames = addedPaths
      .filter(path =>
        path.length === parentPath.length + 1 &&
        this.matchesPathPrefix(path, parentPath),
      )
      .map(path => path[path.length - 1]);

    const nextRouteNames = [
      ...state.routeNames.filter(
        name => !removedImmediateNames.has(name),
      ),
      ...addedImmediateNames.filter(
        name => !state.routeNames.includes(name),
      ),
    ];

    if (
      nextRouteNames.length !== state.routeNames.length ||
      nextRouteNames.some((name, index) => name !== state.routeNames[index])
    ) {
      changed = true;
    }

    if (!changed) {
      return {
        state,
        changed: false,
      };
    }

    if (nextRoutes.length === 0) {
      throw new Error(
        '[ReactNavigationStateAdapter] Cannot remove every route from a navigator.',
      );
    }

    // Preserve the currently active route by key.
    const preservedActiveIndex = originalActiveRoute
      ? nextRoutes.findIndex(
          route => route.key === originalActiveRoute.key,
        )
      : -1;

    if (
      originalActiveRoute &&
      preservedActiveIndex === -1
    ) {
      throw new Error(
        `[ReactNavigationStateAdapter] Active route "${originalActiveRoute.name}" was removed.`,
      );
    }

    const nextIndex =
      preservedActiveIndex >= 0
        ? preservedActiveIndex
        : 0;

    return {
      state: {
        ...state,
        routes: nextRoutes,
        routeNames: nextRouteNames,
        index: nextIndex,
      },
      changed: true,
    };
  }

  // --------------------------------------------------
  // PATH UTILITIES
  // --------------------------------------------------

  private pathsEqual(
    first: readonly string[],
    second: readonly string[],
  ): boolean {
    return (
      first.length === second.length &&
      first.every((segment, index) =>
        segment === second[index],
      )
    );
  }

  private matchesPathPrefix(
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
}
