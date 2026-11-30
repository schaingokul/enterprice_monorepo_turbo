// import {
//   ParamListBase,
// } from '@react-navigation/native';

// import {
//   navigationRef,
// } from '../services/NavigationRef';

// import {
//   NavigationAdapter,
// } from './NavigationAdapter';

// import {
//   NavigationTree,
// } from '../models';

// import {
//   RouteParams,
// } from '../types';

// export class ReactNavigationAdapter
//   implements NavigationAdapter
// {
//   private initialized = false;
//   private ready = false;

//   async initialize(
//     _tree: NavigationTree,
//   ): Promise<void> {

//     if (this.initialized) {
//       return;
//     }

//     this.initialized = true;
//  this.ready = true;
//     console.log(
//       '[NavigationAdapter] Initialized',
//     );
//   }


//   setReady( ready: boolean, ): void { this.ready = ready; console.log( '[NavigationAdapter] Ready:', ready, ); }

//   async navigate(
//     routeName: string,
//     params?: RouteParams,
//   ): Promise<void> {

//     this.ensureInitialized();
//     this.ensureNavigationReady();

//     navigationRef.navigate(
//       routeName as keyof ParamListBase,
//       params,
//     );
//   }

//   async replace(
//     routeName: string,
//     params?: RouteParams,
//   ): Promise<void> {

//     this.ensureInitialized();
//     this.ensureNavigationReady();

//     throw new Error(
//       `Replace is not implemented yet for route: ${routeName}`,
//     );
//   }

//   async goBack(): Promise<void> {

//     this.ensureInitialized();
//     this.ensureNavigationReady();

//     navigationRef.goBack();
//   }

//   async reset(
//     routeName: string,
//     params?: RouteParams,
//   ): Promise<void> {

//     this.ensureInitialized();
//     this.ensureNavigationReady();

//     throw new Error(
//       `Reset is not implemented yet for route: ${routeName}`,
//     );
//   }

//   canGoBack(): boolean {

//     if (!this.initialized) {
//       return false;
//     }

//     if (!navigationRef.isReady()) {
//       return false;
//     }

//     return navigationRef.canGoBack();
//   }

//   getCurrentRoute(): string | undefined {

//     if (!this.initialized) {
//       return undefined;
//     }

//     if (!navigationRef.isReady()) {
//       return undefined;
//     }

//     return navigationRef
//       .getCurrentRoute()
//       ?.name;
//   }

//   async dispose(): Promise<void> {

//     if (!this.initialized) {
//       return;
//     }

//     this.initialized = false;

//     console.log(
//       '[NavigationAdapter] Disposed',
//     );
//   }

//   private ensureInitialized(): void {

//     if (!this.initialized) {
//       throw new Error(
//         '[NavigationAdapter] Adapter is not initialized',
//       );
//     }
//   }

//   private ensureNavigationReady(): void {

//     if (!navigationRef.isReady()) {
//       throw new Error(
//         '[NavigationAdapter] NavigationContainer is not ready',
//       );
//     }
//   }
// }

import {
  ParamListBase,
    StackActions,
    CommonActions,
    DrawerActions,
    type NavigationState,
} from '@react-navigation/native';

import {
  navigationRef,
} from '../services/NavigationRef';

import type {
  NavigationAdapter,
  NavigationRouteInfo,
  NavigationRouteSegment,
} from './NavigationAdapter';

import type {
  NavigationTree,
} from '../models';

import type {
  RouteParams,
} from '../types';
import type { NavigationRouteTarget } from '../models/NavigationRequest';


export class ReactNavigationAdapter
  implements NavigationAdapter {

  private initialized = false;

  private ready = false;


  /**
   * Initializes the adapter.
   *
   * IMPORTANT:
   * initialize() does NOT mean that the
   * NavigationContainer is ready.
   */
  async initialize(
    _tree: NavigationTree,
  ): Promise<void> {

    if (this.initialized) {
      return;
    }

    this.initialized = true;

    this.ready = false;

    console.log(
      '[ReactNavigationAdapter] Initialized',
    );
  }

  /**
   * Push a new route onto the stack.
   *
   * Unlike navigate(), push() always creates
   * a new stack entry, even when the route already
   * exists in the current stack.
   */
  async push(
    routeName: string,
    params?: RouteParams,
  ): Promise<void> {

    console.log(
      '[ReactNavigationAdapter] PUSH called:',
      routeName,
      params,
    );

    this.ensureInitialized();

    this.ensureNavigationReady();

    console.log(
      '[ReactNavigationAdapter] Dispatching PUSH:',
      routeName,
    );

    // navigationRef.dispatch({
    //   type: 'PUSH',
    //   payload: {
    //     name: routeName,
    //     params,
    //   },
    // });

    navigationRef.dispatch(
      StackActions.push(
        routeName,
        params,
      ),
    );

    console.log(
      '[ReactNavigationAdapter] PUSH dispatched:',
      routeName,
    );
  }
  /**
   * Called by NavigationProvider when
   * NavigationContainer becomes ready/unready.
   */
  setReady( ready: boolean, ): void {

    if (!this.initialized && ready) {
      console.warn( '[ReactNavigationAdapter] Cannot set ready before initialization', );

      return;
    }

    this.ready = ready;

    console.log( '[ReactNavigationAdapter] Ready:', ready, );
  }


  /**
   * Navigate to a route.
   */
  async navigate(
    routeName: string,
    params?: RouteParams,
    target?: NavigationRouteTarget,
  ): Promise<void> {

      console.log(
    '[ReactNavigationAdapter] NAVIGATE called:',
    {
      routeName,
      params,
      initialized: this.initialized,
      ready: this.ready,
      refReady: navigationRef.isReady(),
    },
  );

    this.ensureInitialized();

    this.ensureNavigationReady();

    if (target) {
      this.ensureTargetMatches(routeName, target);
      const nestedParams = this.createNestedRouteParams(target, params);
      navigationRef.navigate(
        target.routeNames[0] as keyof ParamListBase,
        nestedParams,
      );
    } else {
      navigationRef.navigate(
        routeName as keyof ParamListBase,
        params,
      );
    }

    console.log(
    '[ReactNavigationAdapter] NAVIGATING:',
    routeName,
  );

  // navigationRef.navigate(
  //     routeName as keyof ParamListBase,
  //     params,
  //   );

  console.log(
    '[ReactNavigationAdapter] NAVIGATE dispatched:',
    routeName,
  );

  console.log(
    '[ReactNavigationAdapter] Current route:',
    navigationRef.getCurrentRoute()?.name,
  );
  }

  async jumpTo(
    routeName: string,
    params: RouteParams | undefined,
    target: NavigationRouteTarget,
  ): Promise<void> {
    this.ensureInitialized();
    this.ensureNavigationReady();
    this.ensureTargetMatches(routeName, target);

    if (target.navigatorType !== 'drawer') {
      throw new Error(
        `[ReactNavigationAdapter] jumpTo requires a screen owned by a drawer: ${routeName}`,
      );
    }

    let drawerState: NavigationState | undefined =
      navigationRef.getRootState();

    if (!drawerState) {
      throw new Error(
        '[ReactNavigationAdapter] Root navigation state is unavailable.',
      );
    }

    for (const parentRouteName of target.routeNames.slice(0, -1)) {
      const parentRoute = drawerState.routes.find(
        route => route.name === parentRouteName,
      );
      const nestedState = parentRoute?.state as NavigationState | undefined;

      if (!nestedState) {
        throw new Error(
          `[ReactNavigationAdapter] Drawer state is unavailable at route: ${parentRouteName}`,
        );
      }

      drawerState = nestedState;
    }

    if (!drawerState.routes.some(route => route.name === routeName)) {
      throw new Error(
        `[ReactNavigationAdapter] Drawer route is not mounted: ${routeName}`,
      );
    }

    navigationRef.dispatch({
      ...DrawerActions.jumpTo(routeName, params),
      target: drawerState.key,
    });
  }

  private ensureTargetMatches(
    routeName: string,
    target: NavigationRouteTarget,
  ): void {
    if (
      target.routeNames.length === 0 ||
      target.routeNames[target.routeNames.length - 1] !== routeName
    ) {
      throw new Error(
        `[ReactNavigationAdapter] Resolved route path does not end at "${routeName}".`,
      );
    }
  }

  private createNestedRouteParams(
    target: NavigationRouteTarget,
    params?: RouteParams,
  ): RouteParams | undefined {
    let nestedParams = params;

    for (let index = target.routeNames.length - 1; index > 0; index -= 1) {
      nestedParams = {
        screen: target.routeNames[index],
        ...(nestedParams ? { params: nestedParams } : {}),
      };
    }

    return nestedParams;
  }


  /**
   * Replace the current route.
   */
  async replace(
    routeName: string,
    params?: RouteParams,
  ): Promise<void> {

    this.ensureInitialized();

    this.ensureNavigationReady();

      // navigationRef.resetRoot({
      //   index: 0,
      //   routes: [
      //     {
      //       name: routeName,
      //       params,
      //     },
      //   ],
      // });

      navigationRef.dispatch(
        StackActions.replace(
          routeName,
          params,
        ),
      );

    // throw new Error(
    //   `[ReactNavigationAdapter] Replace is not implemented for route: ${routeName}`,
    // );
  }


  /**
   * Navigate back.
   */
  async goBack(): Promise<void> {

    this.ensureInitialized();

    this.ensureNavigationReady();

    if (!navigationRef.canGoBack()) {
      throw new Error(
        '[ReactNavigationAdapter] Cannot go back',
      );
    }

    navigationRef.goBack();
  }


  /**
   * Reset navigation.
   */
  async reset(
    routeName: string,
    params?: RouteParams,
  ): Promise<void> {

    this.ensureInitialized();

    this.ensureNavigationReady();

    navigationRef.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [
        {
          name: routeName,
          params,
        },
      ],
    }),
  );

    // throw new Error(
    //   `[ReactNavigationAdapter] Reset is not implemented for route: ${routeName}`,
    // );
  }


  /**
   * Returns whether navigation can go back.
   */
  canGoBack(): boolean {

    if (!this.initialized) {
      return false;
    }

    if (!this.ready) {
      return false;
    }

    if (!navigationRef.isReady()) {
      return false;
    }

    return navigationRef.canGoBack();
  }


    /**
   * Return complete active route identity.
   */
  getCurrentRouteInfo(): NavigationRouteInfo | undefined {
  if (
    !this.initialized ||
    !this.ready ||
    !navigationRef.isReady()
  ) {
    return undefined;
  }

  const rootState = navigationRef.getRootState();

  if (!rootState) {
    return undefined;
  }

  const routePath: NavigationRouteSegment[] = [];
  let currentState: NavigationState | undefined = rootState;

  // Traverse the active route in each nested navigator.
  while (currentState) {
    const activeIndex = currentState.index;
    const activeRoute = currentState.routes[activeIndex];

    if (!activeRoute) {
      break;
    }

    routePath.push({
      routeName: activeRoute.name,
      routeKey: activeRoute.key,
    });

    // Continue into the nested navigator, if one exists.
    const nestedState:any = activeRoute.state;

  currentState = nestedState
    ? nestedState as NavigationState
    : undefined;
  }

  const activeRoute = navigationRef.getCurrentRoute();

  if (!activeRoute) {
    return undefined;
  }

  return {
    routeName: activeRoute.name,
    routeKey: activeRoute.key,
    params: activeRoute.params as RouteParams | undefined,
    routePath,
  };
}

  /**
   * Returns the current route.
   */
  // getCurrentRoute(): string | undefined {

  //   if (!this.initialized) {
  //     return undefined;
  //   }

  //   if (!this.ready) {
  //     return undefined;
  //   }

  //   if (!navigationRef.isReady()) {
  //     return undefined;
  //   }

  //   return navigationRef
  //     .getCurrentRoute()
  //     ?.name;
  // }

  getCurrentRoute(): string | undefined {
      return this.getCurrentRouteInfo()?.routeName;
    }

  /**
   * Dispose the adapter.
   */
  async dispose(): Promise<void> {

    if (!this.initialized) { return; }

    this.ready = false;

    this.initialized = false;

    console.log( '[ReactNavigationAdapter] Disposed', );
  }


  /**
   * Ensures that the adapter has been initialized.
   */
  private ensureInitialized(): void {

    if (!this.initialized) {

      throw new Error(
        '[ReactNavigationAdapter] Adapter is not initialized',
      );
    }
  }


  /**
   * Ensures that both the adapter and
   * NavigationContainer are ready.
   */
  private ensureNavigationReady(): void {

    if (!this.ready) {

      throw new Error(
        '[ReactNavigationAdapter] NavigationContainer is not ready',
      );
    }

    if (!navigationRef.isReady()) {

      throw new Error(
        '[ReactNavigationAdapter] NavigationContainer ref is not ready',
      );
    }
  }
}
