
/**
 * Framework-independent navigation state inspector.
 *
 * Responsibilities:
 * - Inspect nested navigation state.
 * - Identify active routes.
 * - Extract complete route paths.
 * - Identify navigator hierarchy.
 * - Detect malformed or incomplete state.
 *
 * This class never modifies navigation state.
 */

export interface InspectedNavigationRoute {
  readonly routeName: string;
  readonly routeKey?: string;
  readonly routePath: readonly string[];
  readonly parentNavigatorPath: readonly string[];
  readonly isActive: boolean;
  readonly hasNestedState: boolean;
}

export interface InspectedActiveRoute {
  readonly routeName: string;
  readonly routeKey?: string;
  readonly routePath: readonly string[];
  readonly activeNavigatorPath: readonly string[];
  readonly params?: object;
}

export type NavigationStateInspectionIssueCode =
  | 'INVALID_STATE'
  | 'INVALID_ROUTES'
  | 'INVALID_INDEX'
  | 'INVALID_ROUTE'
  | 'MISSING_ROUTE_NAME'
  | 'CYCLIC_STATE';

export interface NavigationStateInspectionIssue {
  readonly code: NavigationStateInspectionIssueCode;
  readonly message: string;
  readonly routePath?: readonly string[];
}

export interface NavigationStateInspectionResult {
  readonly valid: boolean;
  readonly routes: readonly InspectedNavigationRoute[];
  readonly activeRoute?: InspectedActiveRoute;
  readonly issues: readonly NavigationStateInspectionIssue[];
  readonly inspectedAt: number;
}

interface StateRecord {
  readonly [key: string]: unknown;
}

interface InspectionContext {
  readonly routes: InspectedNavigationRoute[];
  readonly issues: NavigationStateInspectionIssue[];
  readonly visitedStates: WeakSet<object>;
}

export class NavigationStateInspector {

  /**
   * Inspect the complete navigation state.
   *
   * Accepts unknown so malformed or partial runtime state
   * can be handled without unsafe assumptions.
   */
  inspect(state: unknown): NavigationStateInspectionResult {
    const context: InspectionContext = {
      routes: [],
      issues: [],
      visitedStates: new WeakSet<object>(),
    };

    let activeRoute: InspectedActiveRoute | undefined;

    if (!this.isRecord(state)) {
      context.issues.push({
        code: 'INVALID_STATE',
        message: 'Navigation state must be an object.',
      });

      return this.createResult(context, undefined);
    }

    activeRoute = this.inspectNavigator(
      state,
      [],
      true,
      context,
    );

    return this.createResult(context, activeRoute);
  }

  /**
   * Extract the currently active route.
   */
  getActiveRoute(
    state: unknown,
  ): InspectedActiveRoute | undefined {
    return this.inspect(state).activeRoute;
  }

  /**
   * Extract all route names from the navigation hierarchy.
   */
  getRouteNames(state: unknown): readonly string[] {
    const result = this.inspect(state);

    return Object.freeze(
      result.routes.map(route => route.routeName),
    );
  }

  /**
   * Extract all active route path segments.
   */
  getActiveRoutePath(
    state: unknown,
  ): readonly string[] {
    const activeRoute = this.getActiveRoute(state);

    return activeRoute?.routePath ?? Object.freeze([]);
  }

  /**
   * Extract the active navigator hierarchy.
   */
  getActiveNavigatorPath(
    state: unknown,
  ): readonly string[] {
    const activeRoute = this.getActiveRoute(state);

    return (
      activeRoute?.activeNavigatorPath ??
      Object.freeze([])
    );
  }

  // --------------------------------------------------
  // INTERNAL NAVIGATOR INSPECTION
  // --------------------------------------------------

  private inspectNavigator(
    state: StateRecord,
    parentPath: readonly string[],
    parentIsActive: boolean,
    context: InspectionContext,
  ): InspectedActiveRoute | undefined {

    if (context.visitedStates.has(state)) {
      context.issues.push({
        code: 'CYCLIC_STATE',
        message: 'Circular navigation state reference detected.',
        routePath: Object.freeze([...parentPath]),
      });

      return undefined;
    }

    context.visitedStates.add(state);

    const routes = state.routes;

    if (!Array.isArray(routes)) {
      context.issues.push({
        code: 'INVALID_ROUTES',
        message: 'Navigation state does not contain a valid routes array.',
        routePath: Object.freeze([...parentPath]),
      });

      return undefined;
    }

    const index = state.index;

    const validIndex =
      Number.isInteger(index) &&
      (index as number) >= 0 &&
      (index as number) < routes.length;

    if (!validIndex) {
      context.issues.push({
        code: 'INVALID_INDEX',
        message: 'Navigation state contains an invalid active route index.',
        routePath: Object.freeze([...parentPath]),
      });
    }

    let activeRoute: InspectedActiveRoute | undefined;

    for (let routeIndex = 0; routeIndex < routes.length; routeIndex++) {
      const route = routes[routeIndex];

      if (!this.isRecord(route)) {
        context.issues.push({
          code: 'INVALID_ROUTE',
          message: `Route at index ${routeIndex} is not a valid object.`,
          routePath: Object.freeze([...parentPath]),
        });

        continue;
      }

      if (
        typeof route.name !== 'string' ||
        route.name.trim().length === 0
      ) {
        context.issues.push({
          code: 'MISSING_ROUTE_NAME',
          message: `Route at index ${routeIndex} has no valid name.`,
          routePath: Object.freeze([...parentPath]),
        });

        continue;
      }

      const routeName = route.name;
      const routeKey =
        typeof route.key === 'string'
          ? route.key
          : undefined;

      const routePath = [
        ...parentPath,
        routeName,
      ];

      const isActive =
        parentIsActive &&
        validIndex &&
        routeIndex === index;

      const nestedState = this.isRecord(route.state)
        ? route.state
        : undefined;

      const inspectedRoute: InspectedNavigationRoute = {
        routeName,
        routeKey,
        routePath: Object.freeze([...routePath]),
        parentNavigatorPath: Object.freeze([...parentPath]),
        isActive,
        hasNestedState: nestedState !== undefined,
      };

      context.routes.push(
        Object.freeze(inspectedRoute),
      );

      if (isActive) {
        const activeNavigatorPath = [
          ...parentPath,
        ];

        if (nestedState) {
          activeNavigatorPath.push(routeName);
        }

        const params = this.isRecord(route.params)
          ? route.params
          : undefined;

        activeRoute = {
          routeName,
          routeKey,
          routePath: Object.freeze([...routePath]),
          activeNavigatorPath: Object.freeze([
            ...activeNavigatorPath,
          ]),
          params,
        };

        if (nestedState) {
          const nestedActiveRoute = this.inspectNavigator(
            nestedState,
            routePath,
            true,
            context,
          );

          if (nestedActiveRoute) {
            activeRoute = nestedActiveRoute;
          }
        }
      } else if (nestedState) {
        // Inspect inactive nested navigators too.
        // They are useful when reconciling inactive history.
        this.inspectNavigator(
          nestedState,
          routePath,
          false,
          context,
        );
      }
    }

    return activeRoute;
  }

  // --------------------------------------------------
  // INTERNAL VALIDATION
  // --------------------------------------------------

  private isRecord(
    value: unknown,
  ): value is StateRecord {
    return (
      typeof value === 'object' &&
      value !== null &&
      !Array.isArray(value)
    );
  }

  // --------------------------------------------------
  // RESULT CREATION
  // --------------------------------------------------

  private createResult(
    context: InspectionContext,
    activeRoute?: InspectedActiveRoute,
  ): NavigationStateInspectionResult {
    return Object.freeze({
      valid: context.issues.length === 0,
      routes: Object.freeze([...context.routes]),
      activeRoute: activeRoute
        ? Object.freeze(activeRoute)
        : undefined,
      issues: Object.freeze([...context.issues]),
      inspectedAt: Date.now(),
    });
  }
}
