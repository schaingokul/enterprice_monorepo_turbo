import type { ComponentType } from 'react';

import type {
  DrawerAnimationConfig,
} from './DrawerAnimationConfig';

import type {
  DrawerGestureConfig,
} from './DrawerGestureConfig';

import type {
  DrawerBackdropConfig,
} from './DrawerBackdropConfig';

import type {
  DrawerBehaviorConfig,
} from './DrawerBehaviorConfig';

import type {
  DrawerPresentationConfig,
} from './DrawerPresentationConfig';

export type DrawerPlacement =
  | 'left'
  | 'right'
  | 'bottom';

export interface BaseDrawerConfiguration {
  readonly enabled?: boolean;

  readonly placement?: DrawerPlacement;

  readonly content?: ComponentType<any>;

  readonly animation?: DrawerAnimationConfig;

  readonly gesture?: DrawerGestureConfig;

  readonly backdrop?: DrawerBackdropConfig;

  readonly behavior?: DrawerBehaviorConfig;

  readonly presentation?: DrawerPresentationConfig;
}

export interface SideDrawerConfiguration
  extends BaseDrawerConfiguration {
  readonly placement?: 'left' | 'right';

  readonly width?: number | `${number}%`;
}

export interface BottomDrawerConfiguration
  extends BaseDrawerConfiguration {
  readonly placement: 'bottom';

  readonly height?: number | `${number}%`;

  readonly snapPoints?: readonly number[];

  readonly initialSnapIndex?: number;

  readonly showHandle?: boolean;
}

export type DrawerConfiguration =
  | SideDrawerConfiguration
  | BottomDrawerConfiguration;