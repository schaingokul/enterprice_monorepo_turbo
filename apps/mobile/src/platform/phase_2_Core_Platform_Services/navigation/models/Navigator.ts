import type { ComponentType } from 'react';
import type { NavigationNode, NavigationOptions } from './NavigationNode';
import type { NavigationTabBarConfig } from './NavigationTabBarConfig';
import type {
  NavigationTransactionConfig,
} from '../transitions/NavigationTransactionConfig';
import type {
  NavigatorTransitionProfile,
} from '../transitions/TransitionConfig';

import type {
  DrawerConfiguration,
} from './drawer/DrawerConfiguration';

export type NavigatorType = 'stack' | 'tab' | 'drawer' | 'modal';

interface BaseNavigator {
  readonly id?: string;
  readonly name: string;
  readonly children: readonly NavigationNode[];
  readonly transaction?: NavigationTransactionConfig;
  readonly transition?: NavigatorTransitionProfile;
  readonly options?: NavigationOptions;
  /** Optional app-owned drawer content rendered by DrawerBuilder. */
  readonly drawerContent?: ComponentType<any>;
  /** Optional drawer panel width in React Native layout units. */
  readonly drawerWidth?: number;
}

export interface StackNavigator extends BaseNavigator {
  readonly type: 'stack';
  readonly tabBar?: never;
  readonly drawerContent?: never;
  readonly drawerWidth?: never;
}

export interface TabNavigator extends BaseNavigator {
  readonly type: 'tab';
  readonly tabBar?: NavigationTabBarConfig;
  readonly drawerContent?: never;
  readonly drawerWidth?: never;
}

export interface DrawerNavigator extends BaseNavigator {
  readonly type: 'drawer';
  readonly tabBar?: never;
}

export interface ModalNavigator extends BaseNavigator {
  readonly type: 'modal';
  readonly tabBar?: never;
  readonly drawerContent?: never;
  readonly drawerWidth?: never;
}

/** Discriminated configuration for supported navigator types. */
export type Navigator =
  | StackNavigator
  | TabNavigator
  | DrawerNavigator
  | ModalNavigator;
