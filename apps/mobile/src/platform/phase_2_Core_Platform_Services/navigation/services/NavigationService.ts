import { RouteParams } from '../types';
import {
  NavigationHistoryEntry,
} from './NavigationHistory';

import { NavigationAction } from '../models';

export interface NavigationResult {
  success: boolean;

  routeName?: string;

  action?: NavigationAction;

  fromRoute?: string;

  reason?: string;

  blockedBy?:
    | 'route'
    | 'policy'
    | 'guard'
    | 'adapter';

  metadata?: Record<string, unknown>;

  timestamp?: number;
}

export interface NavigationService {

  navigate(
    routeName: string,
    params?: RouteParams,
  ): Promise<NavigationResult>;

  jumpTo(
    routeName: string,
    params?: RouteParams,
  ): Promise<NavigationResult>;

  push(
    routeName: string,
    params?: RouteParams,
  ): Promise<NavigationResult>;

  replace(
    routeName: string,
    params?: RouteParams,
  ): Promise<NavigationResult>;

  goBack(): Promise<NavigationResult>;

  reset(
    routeName: string,
    params?: RouteParams,
  ): Promise<NavigationResult>;

  canGoBack(): boolean;

  getCurrentRoute(): string | undefined;

  getHistory(): NavigationHistoryEntry[];
}
