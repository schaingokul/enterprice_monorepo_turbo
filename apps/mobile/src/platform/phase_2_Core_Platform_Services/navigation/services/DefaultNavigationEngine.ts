import { NavigationAdapter } from '../adapters';
import type { NavigationRouteSegment } from '../adapters';

import type {
  NavigationGuard,
  NavigationGuardContext,
} from '../guards';

import {
  NavigatorRegistry,
  NavigationRegistry,
  NavigationTreeRegistry,
} from '../registry';
import { NavigationTargetResolver } from '../registry/NavigationTargetResolver';

import type {
  NavigationNode,
  NavigationTree,
} from '../models';
import type {
  NavigationRouteTarget,
} from '../models/NavigationRequest';

import type { Navigator } from '../models/Navigator';

import type { ScreenNode } from '../models/NavigationNode';

// import type { NavigatorType } from '../models/Navigator';

import type {
  RouteParams,
} from '../types';

import { NavigationHistory } from './NavigationHistory';
import type { NavigationHistoryEntry } from './NavigationHistory';

import {
  NavigationResult,
  NavigationService,
} from './NavigationService';

import {
  NavigationEngine,
} from '../engine/NavigationEngine';


import {
  NavigationPolicy,
  NavigationPolicyResolver,
} from '../policies';

import {TransitionManager} from '../transitions/TransitionManager';
import type {
  NavigationSecurityContextProvider,
} from '../security/NavigationSecurityContextProvider';

import type {
  TransitionAction,
  TransitionRequest,
  TransitionScreenIdentity,
} from '../transitions/TransitionTypes';

export class DefaultNavigationEngine
  implements NavigationService, NavigationEngine
{
  readonly name = 'NavigationEngine';

  private transitionSequence = 0;

  private readonly targetResolver = new NavigationTargetResolver();

constructor(
  private readonly registry: NavigationRegistry,
  private readonly navigatorRegistry: NavigatorRegistry,
  private readonly adapter: NavigationAdapter,
  private readonly history: NavigationHistory,
  private readonly treeRegistry: NavigationTreeRegistry,
  private readonly policyResolver: NavigationPolicyResolver,
  private readonly policy: NavigationPolicy,
  private readonly transitionManager: TransitionManager,
  private readonly securityContextProvider?: NavigationSecurityContextProvider,
) {}


  /**
   * Called by NavigationProvider when
   * NavigationContainer becomes ready/unready.
   *
   * This does NOT initialize the adapter.
   * It only updates the runtime readiness state.
   */
  setReady(
    ready: boolean,
  ): void {

    this.adapter.setReady(ready);
  }


  /**
   * Initializes the navigation engine.
   *
   * This registers the navigation tree and
   * initializes the adapter.
   *
   * IMPORTANT:
   * initialize() does NOT mean that the
   * NavigationContainer is ready.
   */
  async initialize(
    tree: NavigationTree,
  ): Promise<void> {

    console.log( '[DefaultNavigationEngine] initialize()', );

    console.log( '[DefaultNavigationEngine] treeRegistry:', this.treeRegistry, );

    console.log( '[DefaultNavigationEngine] registerTree:', this.treeRegistry?.registerTree, );

    console.log( '[DefaultNavigationEngine] navigatorRegistry:', this.navigatorRegistry, );

    console.log( '[DefaultNavigationEngine] registry:', this.registry, );

    this.treeRegistry.registerTree(tree);

    await this.adapter.initialize(tree);
  }


  /**
   * Updates the navigation configuration.
   *
   * This only updates the navigation tree.
   * It does not change NavigationContainer readiness.
   */
  configure( tree: NavigationTree, ): void {
    this.treeRegistry.registerTree(tree);
  }

  /**
   * Navigate to a registered route.
   */
  async navigate(
    routeName: string,
    params?: RouteParams,
  ): Promise<NavigationResult> {
    return this.executeRouteRequest('navigate', routeName, params);
  }

  /** Jump to a drawer route after the same policy, guard, and transition checks. */
  async jumpTo(
    routeName: string,
    params?: RouteParams,
  ): Promise<NavigationResult> {
    return this.executeRouteRequest('jumpTo', routeName, params);
  }

  private async executeRouteRequest(
    action: 'navigate' | 'jumpTo',
    routeName: string,
    params?: RouteParams,
  ): Promise<NavigationResult> {
    const route = this.resolveRoute(routeName);
    const target = this.resolveNavigationTarget(routeName);
    const fromRoute = this.adapter.getCurrentRoute();
    const timestamp = Date.now();

    if (!route || !target) {
      return {
        success: false,
        routeName,
        action,
        fromRoute,
        reason: `Route is missing or ambiguous in the active navigation tree: ${routeName}`,
        blockedBy: 'route',
        timestamp,
      };
    }

    if (
      action === 'jumpTo' &&
      target.navigatorType !== 'drawer'
    ) {
      return {
        success: false,
        routeName,
        action,
        fromRoute,
        reason: `jumpTo requires a route owned by a drawer: ${routeName}`,
        blockedBy: 'route',
        timestamp,
      };
    }

    const policyDecision = await this.evaluatePolicy(routeName, params, route);

    if (!policyDecision.allowed) {
      return {
        success: false,
        routeName,
        action,
        fromRoute,
        reason: policyDecision.reason ?? 'Navigation blocked by policy',
        blockedBy: 'policy',
        timestamp,
      };
    }

    const allowed = await this.executeGuards(
      routeName,
      params,
      route.guards,
    );

    if (!allowed) {
      return {
        success: false,
        routeName,
        action,
        fromRoute,
        reason: 'Navigation blocked by guard',
        blockedBy: 'guard',
        timestamp,
      };
    }

    try {
      const targetIdentity = this.resolveRequestTransitionIdentity(
        routeName,
        params,
        route,
      );

      await this.executeTransition(
        action,
        () => action === 'jumpTo'
          ? this.adapter.jumpTo(routeName, params, target)
          : this.adapter.navigate(routeName, params, target),
        targetIdentity,
      );

      this.addHistory(routeName, params);

      return { success: true, routeName, action };
    } catch (error) {
      return {
        success: false,
        routeName,
        reason: error instanceof Error ? error.message : 'Navigation failed',
        action,
        fromRoute,
        blockedBy: 'adapter',
        timestamp,
      };
    }
  }


  /**
   * Replace the current route.
   */
  async replace(
    routeName: string,
    params?: RouteParams,
  ): Promise<NavigationResult> {

    const route =
      this.registry.get(routeName);


    if (!route) {

      return {
        success: false,
        routeName,
        reason:
          `Route not found: ${routeName}`,
      };
    }


    const allowed =
      await this.executeGuards(
        routeName,
        params,
        route.guards,
      );


    if (!allowed) {

      return {
        success: false,
        routeName,
        reason:
          'Navigation blocked by guard',
      };
    }


    try {

      await this.executeTransition(
        'replace',
         () => this.adapter.replace(routeName, params),
        this.resolveTransitionIdentity(routeName, params) ?? {
          routeName,
          params,
        },
      );
      // await this.adapter.replace(
      //   routeName,
      //   params,
      // );


      this.replaceHistory(
        routeName,
        params,
      );


      return {
        success: true,
        routeName,
      };

    } catch (error) {

      return {
        success: false,
        routeName,
        reason:
          error instanceof Error
            ? error.message
            : 'Navigation replace failed',
      };
    }
  }


  /**
   * Navigate back.
   */
  async goBack(): Promise<NavigationResult> {

    if (!this.adapter.canGoBack()) {

      return {
        success: false,
        reason:
          'Cannot go back',
      };
    }


    try {
      
       const entries = this.history.getAll();
       // The previous history entry is the expected back destination.
      const previousEntry =
        entries.length >= 2
          ? entries[entries.length - 2]
          : undefined;

     const target: TransitionScreenIdentity | undefined =
        previousEntry
          ? this.resolveTransitionIdentity(
              previousEntry.routeName,
              previousEntry.params,
            ) ?? {
              routeName: previousEntry.routeName,
              params: previousEntry.params,
            }
          : undefined;

      await this.executeTransition(
        'goBack',
        () => this.adapter.goBack(),
        target,
      );

      // await this.adapter.goBack();

      this.history.pop();


      return {
        success: true,
      };

    } catch (error) {

      return {
        success: false,
        reason:
          error instanceof Error
            ? error.message
            : 'Back navigation failed',
      };
    }
  }


  /**
   * Reset the navigation state.
   */
  async reset(
    routeName: string,
    params?: RouteParams,
  ): Promise<NavigationResult> {

    const route =
      this.registry.get(routeName);


    if (!route) {

      return {
        success: false,
        routeName,
        reason:
          `Route not found: ${routeName}`,
      };
    }


    const allowed =
      await this.executeGuards(
        routeName,
        params,
        route.guards,
      );


    if (!allowed) {

      return {
        success: false,
        routeName,
        reason:
          'Navigation blocked by guard',
      };
    }


    try {

       await this.executeTransition(
        'reset',
        () => this.adapter.reset(routeName, params),
        this.resolveTransitionIdentity(routeName, params) ?? {
          routeName,
          params,
        },
      );
      // await this.adapter.reset(
      //   routeName,
      //   params,
      // );


      this.history.clear();


      this.addHistory(
        routeName,
        params,
      );


      return {
        success: true,
        routeName,
      };

    } catch (error) {

      return {
        success: false,
        routeName,
        reason:
          error instanceof Error
            ? error.message
            : 'Navigation reset failed',
      };
    }
  }

 /**
 * Central transition execution.
 *
 * TransitionManager coordinates:
 * 1. Current screen exit
 * 2. Actual adapter navigation
 * 3. Incoming screen enter
 */
private async executeTransition(
  action: TransitionAction,
  navigate: () => Promise<unknown>,
  target?: TransitionScreenIdentity,
): Promise<void> {
  const currentRoute = this.adapter.getCurrentRouteInfo();

const from: TransitionScreenIdentity | undefined =
  currentRoute
    ? this.resolveTransitionIdentity(
        currentRoute.routeName,
        currentRoute.params,
        currentRoute.routeKey,
        currentRoute.routePath,
      ) ?? {
        routeName: currentRoute.routeName,
        routeKey: currentRoute.routeKey,
        params: currentRoute.params,
      }
    : undefined;

  const request: TransitionRequest = {
    id: `${Date.now()}-${++this.transitionSequence}`,
    action,
    from,
    to: target,
    params: target?.params,
    timestamp: Date.now(),
  };

  const context = await this.transitionManager.execute(
    request,
    navigate,
    () => {
      const current = this.adapter.getCurrentRouteInfo();

      if (!current) {
        return undefined;
      }

      return (
        this.resolveTransitionIdentity(
          current.routeName,
          current.params,
          current.routeKey,
          current.routePath,
        ) ?? {
          routeName: current.routeName,
          routeKey: current.routeKey,
          params: current.params,
        }
      );
    },
  );

  if (context.status !== 'completed') {
    throw new Error(
      context.error ?? `Transition ${context.status}`,
    );
  }
}



/**
 * Resolve a screen's complete transition identity.
 *
 * Screen names must resolve unambiguously across
 * all registered navigation trees.
 */
  private resolveTransitionIdentity(
  routeName: string,
  params?: RouteParams,
  routeKey?: string,
  routePath?: NavigationRouteSegment[],
): TransitionScreenIdentity | undefined {

  interface ScreenCandidate {
    treeName: string;
    routeName: string;
    navigatorName: string;
    navigatorType: Navigator['type'];
    navigatorPath: string[];
  }

  const candidates: ScreenCandidate[] = [];

  /**
   * Recursively collect registered screens and
   * their complete parent navigator hierarchy.
   */
  const findScreens = (
    treeName: string,
    navigator: Navigator,
    navigatorPath: string[],
  ): void => {

    const currentNavigatorPath = [
      ...navigatorPath,
      navigator.name,
    ];

    for (const node of navigator.children) {

      if (node.type === 'screen') {

        if (node.name === routeName) {
          candidates.push({
            treeName,
            routeName: node.name,
            navigatorName: navigator.name,
            navigatorType: navigator.type,
            navigatorPath: currentNavigatorPath,
          });
        }

        // Support legacy nested subTabs.
        if (node.subTabs?.length) {
          findSubTabs(
            treeName,
            navigator,
            currentNavigatorPath,
            node.subTabs,
          );
        }

        continue;
      }

      if (node.type === 'navigator') {
        findScreens(
          treeName,
          node.navigator,
          currentNavigatorPath,
        );
      }
    }
  };

  /**
   * Recursively collect legacy subTab screens.
   */
  const findSubTabs = (
    treeName: string,
    navigator: Navigator,
    navigatorPath: string[],
    screens: ScreenNode[],
  ): void => {

    for (const screen of screens) {

      if (screen.name === routeName) {
        candidates.push({
          treeName,
          routeName: screen.name,
          navigatorName: navigator.name,
          navigatorType: navigator.type,
          navigatorPath,
        });
      }

      if (screen.subTabs?.length) {
        findSubTabs(
          treeName,
          navigator,
          navigatorPath,
          screen.subTabs,
        );
      }
    }
  };

  // Collect candidates from every registered tree.
  for (const tree of this.treeRegistry.getAllTrees()) {

    findScreens(
      tree.root.name,
      tree.root,
      [],
    );
  }

  // No registered screen found.
  if (candidates.length === 0) {
    return undefined;
  }

  /**
   * Case 1:
   * No route path is available.
   * Resolve only if the screen name is unique.
   */
  if (!routePath?.length) {

    if (candidates.length !== 1) {
      return undefined;
    }

    const candidate = candidates[0];

    return {
      treeName: candidate.treeName,
      routeName: candidate.routeName,
      navigatorName: candidate.navigatorName,
      navigatorType: candidate.navigatorType,
      routeKey,
      params,
    };
  }

  /**
   * Case 2:
   * A route path is available.
   * Use it to identify the correct navigator.
   */
  const pathNames = routePath.map(
    segment => segment.routeName,
  );

  const lastPathName = pathNames[pathNames.length - 1];

  const parentPathNames =
    lastPathName === routeName
      ? pathNames.slice(0, -1)
      : pathNames;

  if (parentPathNames.length === 0) {
    return undefined;
  }

  /**
   * Match the candidate navigator hierarchy
   * against the active route path.
   */
  const matchingCandidates = candidates.filter(
    candidate => {

      const navigatorPath = candidate.navigatorPath.slice(1);

      if (navigatorPath.length > parentPathNames.length) {
        return false;
      }

      // return navigatorPath.every(
      //   (navigatorName, index) =>
      //     navigatorName === parentPathNames[offset + index],
      // );
       return navigatorPath.every(
          (navigatorName, index) =>
            navigatorName === parentPathNames[index],
        );
    },
  );

  // Never guess when multiple candidates match.
  if (matchingCandidates.length !== 1) {
    return undefined;
  }

  const match = matchingCandidates[0];

  return {
    treeName: match.treeName,
    routeName: match.routeName,
    navigatorName: match.navigatorName,
    navigatorType: match.navigatorType,
    routeKey,
    params,
  };
}
  /**
   * Returns whether navigation can go back.
   */
  canGoBack(): boolean {

    return this.adapter.canGoBack();
  }


  /**
   * Returns the current route.
   */
  getCurrentRoute(): string | undefined {

    return this.adapter.getCurrentRoute();
  }


  /**
   * Returns navigation history.
   */
  getHistory(): NavigationHistoryEntry[] {

    return this.history.getAll();
  }


  /**
   * Disposes the navigation engine.
   */
  async dispose(): Promise<void> {
    this.transitionManager.cancel();

    this.history.clear();

    this.adapter.setReady(false);

    await this.adapter.dispose();
  }

  private async evaluatePolicy(
  routeName: string,
  params?: RouteParams,
  route?: import('../models').NavigationNode,
): Promise<{
  allowed: boolean;
  reason?: string;
}> {

  const policyConfig =
    this.policyResolver.resolve(route);

  if (!policyConfig) {
    return {
      allowed: true,
    };
  }
  
  const decision =
    await this.policy.evaluate(
      {
        request: {
          action: 'navigate',
          routeName,
          params,
        },

        node: route,

        security: this.securityContextProvider
          ? await this.securityContextProvider.getSecurityContext()
          : { authenticated: false },
      },
      policyConfig,
    );

  if (!decision.allowed) {
    return {
      allowed: false,
      reason: decision.reason,
    };
  }

  return {
    allowed: true,
  };
}

  /**
   * Executes all guards for a route.
   *
   * All guards must allow navigation.
   */
  private async executeGuards(
    routeName: string,
    params: RouteParams | undefined,
    guards: NavigationGuard[] = [],
  ): Promise<boolean> {

    if (guards.length === 0) {
      return true;
    }


    const context: NavigationGuardContext = {
      routeName,
      params,
    };


    for (const guard of guards) {

      const allowed =
        await guard.canActivate(
          context,
        );


      if (!allowed) {
        return false;
      }
    }


    return true;
  }

   // ========================================
  // ROUTE RESOLVER
  // ========================================

  private resolveRoute(
    routeName: string,
  ): NavigationNode | undefined {

    const screenRoute =
      this.registry.get(
        routeName,
      );

    if (screenRoute) {
      return screenRoute;
    }

    const navigatorRoute =
      this.navigatorRegistry.get(
        routeName,
      );

    if (navigatorRoute) {
      return {
        type: 'navigator',
        navigator: navigatorRoute,
      };
    }

    return undefined;
  }

  private resolveNavigationTarget(
    routeName: string,
  ): NavigationRouteTarget | undefined {
    return this.targetResolver.resolve(
      this.treeRegistry.getAllTrees(),
      routeName,
    );
  }

  private resolveRequestTransitionIdentity(
    routeName: string,
    params: RouteParams | undefined,
    route: NavigationNode,
  ): TransitionScreenIdentity {
    const requestedName = this.getDeepestRequestedRouteName(params);
    const requestedRoute = requestedName
      ? this.resolveRoute(requestedName)
      : undefined;

    const transitionRouteName = route.type === 'navigator'
      ? requestedRoute?.type === 'navigator'
        ? this.findFirstScreenName(requestedRoute.navigator) ?? routeName
        : requestedName ?? this.findFirstScreenName(route.navigator) ?? routeName
      : routeName;

    return this.resolveTransitionIdentity(transitionRouteName, params) ?? {
      routeName: transitionRouteName,
      params,
    };
  }

  private getDeepestRequestedRouteName(
    params?: RouteParams,
  ): string | undefined {
    let currentParams: RouteParams | undefined = params;
    let routeName: string | undefined;

    while (currentParams) {
      if (typeof currentParams.screen === 'string') {
        routeName = currentParams.screen;
      }

      const nestedParams = currentParams.params;
      currentParams = nestedParams && typeof nestedParams === 'object'
        ? nestedParams as RouteParams
        : undefined;
    }

    return routeName;
  }

  private findFirstScreenName(navigator: Navigator): string | undefined {
    for (const child of navigator.children) {
      if (child.type === 'screen') {
        return child.name;
      }

      const nestedScreenName = this.findFirstScreenName(child.navigator);
      if (nestedScreenName) {
        return nestedScreenName;
      }
    }

    return undefined;
  }

  /**
   * Adds a route to navigation history.
   */
  private addHistory(
    routeName: string,
    params?: RouteParams,
  ): void {

    this.history.push({
      routeName,
      params,
      timestamp: Date.now(),
    });
  }


  /**
   * Replaces the latest history entry.
   */
  private replaceHistory(
    routeName: string,
    params?: RouteParams,
  ): void {

    this.history.pop();

    this.addHistory(
      routeName,
      params,
    );
  }

  async push(
    routeName: string,
    params?: RouteParams,
  ): Promise<NavigationResult> {

    const route =
      this.registry.get(routeName);

    if (!route) {
      return {
        success: false,
        routeName,
        reason:
          `Route not found: ${routeName}`,
      };
    }

    const allowed =
      await this.executeGuards(
        routeName,
        params,
        route.guards,
      );

    if (!allowed) {
      return {
        success: false,
        routeName,
        reason:
          'Navigation blocked by guard',
      };
    }

    try {

        await this.executeTransition(
        'push',
         () => this.adapter.push(routeName, params),
        this.resolveTransitionIdentity(routeName, params) ?? {
          routeName,
          params,
        },
      );
      // await this.adapter.push(
      //   routeName,
      //   params,
      // );

      this.addHistory(
        routeName,
        params,
      );

      return {
        success: true,
        routeName,
      };

    } catch (error) {

      return {
        success: false,
        routeName,
        reason:
          error instanceof Error
            ? error.message
            : 'Navigation push failed',
      };
    }
  }
}

