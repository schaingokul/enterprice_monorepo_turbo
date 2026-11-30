import { Engine } from '../../../engineRegister/Engine';

import {
  NavigationResult,
} from '../services/NavigationService';

import {
  NavigationHistoryEntry,
} from '../services/NavigationHistory';

import {
  NavigationTree,
} from '../models';

import {
  RouteParams,
} from '../types';

export interface NavigationEngine
  extends Omit<Engine, 'initialize'> {
    push(arg0: string): unknown;

 readonly name: string;
  initialize(
    tree: NavigationTree,
  ): Promise<void>;

  navigate(
    routeName: string,
    params?: RouteParams,
  ): Promise<NavigationResult>;

  jumpTo(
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

  setReady(ready: boolean): void;

  dispose(): Promise<void>;
}


