import React from 'react';

import type {
  Navigator,
} from '../models';

import {
  StackBuilder,
} from './StackBuilder';

import {
  TabBuilder,
} from './TabBuilder';

import {
  DrawerBuilder,
} from './DrawerBuilder';

import {
  ModalBuilder,
} from './ModalBuilder';

export interface NavigatorBuilderProps {
  readonly navigator: Navigator;
}

export const NavigatorBuilder: React.FC<
  NavigatorBuilderProps
> = ({ navigator }) => {
  switch (navigator.type) {
    case 'stack':
      return (
        <StackBuilder
          navigator={navigator}
        />
      );

    case 'tab':
      return (
        <TabBuilder
          navigator={navigator}
        />
      );

    case 'drawer':
      return (
        <DrawerBuilder
          navigator={navigator}
        />
      );

    case 'modal':
      return (
        <ModalBuilder
          navigator={navigator}
        />
      );

    default:
      return assertNeverNavigator(navigator);
  }
};

const assertNeverNavigator = (navigator: never): never => {
  const type = (navigator as unknown as { type?: unknown }).type;
  throw new Error(`Unsupported navigator type: ${String(type)}`);
};
