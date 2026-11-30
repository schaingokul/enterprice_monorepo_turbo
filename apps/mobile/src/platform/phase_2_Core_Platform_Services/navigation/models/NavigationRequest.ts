import type { RouteParams } from '../types';
import type { NavigatorType } from './Navigator';

/**
 * Supported navigation actions.
 */

export type NavigationAction =
  | 'navigate'
  | 'jumpTo'
  | 'push'
  | 'replace'
  | 'goBack'
  | 'reset';

/**
 * Registered route path resolved from the application tree.
 * `routeNames` omits the root navigator because it is not a route
 * inside React Navigation's root state.
 */
export interface NavigationRouteTarget {
  readonly routeNames: readonly string[];
  readonly routeKind: 'screen' | 'navigator';
  readonly navigatorName: string;
  readonly navigatorType: NavigatorType;
}

  /**
 * Navigation request configuration.
 *
 * Describes an operation requested by the application,
 * including its destination, parameters, and optional source.
 */

export interface NavigationRequest {
  readonly action: NavigationAction;

  readonly routeName: string;

  readonly params?: RouteParams;

  /**
   * Optional source of the navigation request.
   *
   * Examples:
   * 'ui'
   * 'deeplink'
   * 'notification'
   * 'system'
   */
  readonly source?: string;
}
