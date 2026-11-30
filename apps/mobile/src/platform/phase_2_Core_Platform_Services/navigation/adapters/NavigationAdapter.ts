import { NavigationTree } from '../models';
import { RouteParams } from '../types';
import type { NavigatorType } from '../models/Navigator';
import type { NavigationRouteTarget } from '../models/NavigationRequest';

export interface NavigationRouteSegment {
  readonly routeName: string;
  readonly routeKey: string;
  readonly nodeId?: string;
  readonly navigatorId?: string;
}

/**
 * Identifies the currently active React Navigation route.
 */
export interface NavigationRouteInfo {
  routeName: string;
  routeKey: string;
  params?: RouteParams;

  readonly nodeId?: string;
  readonly navigatorId?: string;

    /**
   * Navigation tree containing the active route.
   */
  treeName?: string;

  /**
   * Navigator directly owning the active route.
   */
  navigatorName?: string;

  /**
   * Type of the owning navigator.
   */
  navigatorType?: NavigatorType;

  routePath?: NavigationRouteSegment[];
}

export interface NavigationAdapter {
  initialize(tree: NavigationTree): Promise<void>;

  push(
    routeName: string,
    params?: RouteParams,
  ): Promise<void>;
  
  navigate(
    routeName: string,
    params?: RouteParams,
    target?: NavigationRouteTarget,
  ): Promise<void>;

  jumpTo(
    routeName: string,
    params: RouteParams | undefined,
    target: NavigationRouteTarget,
  ): Promise<void>;

  replace(
    routeName: string,
    params?: RouteParams,
  ): Promise<void>;

  goBack(): Promise<void>;

  reset(
    routeName: string,
    params?: RouteParams,
  ): Promise<void>;

  canGoBack(): boolean;

  getCurrentRoute(): string | undefined;

    /**
   * Returns the complete identity of the active route.
   */
  getCurrentRouteInfo(): NavigationRouteInfo | undefined;

  /** * Called by NavigationProvider when * React Navigation Container becomes ready. */ 
  
  setReady(ready: boolean): void;

  dispose(): Promise<void>;
  
}
