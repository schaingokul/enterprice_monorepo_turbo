import type { RouteParams } from '../types';

import {
  NavigationDecision,
} from '../models';

export interface NavigationGuardContext {
  routeName: string;

  params?: RouteParams;
}

export interface NavigationGuard {
  readonly name: string;

  canActivate(
    context: NavigationGuardContext,
  ): Promise<NavigationDecision>;
}