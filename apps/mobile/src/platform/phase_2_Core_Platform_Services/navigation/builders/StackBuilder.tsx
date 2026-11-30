
// New 
import React from 'react';

import {
  createNativeStackNavigator,
  type NativeStackNavigationOptions,
} from '@react-navigation/native-stack';

import type {
  StackNavigator,
  NavigationNode,
  NavigationOptions,
} from '../models';

import { NavigationNodeRenderer } from './NavigationNodeRenderer';
import { buildScreen } from './ScreenBuilder';
import { toModalOptions } from './ModalOptionsMapper';

const Stack = createNativeStackNavigator();

export interface StackBuilderProps {
  navigator: StackNavigator;
}

const getStackOptions = (
  options?: NavigationOptions,
): NativeStackNavigationOptions => {
  if (!options) {
    return { headerShown: false };
  }

  const Header = options.header?.component;
  const modalOptions = options.modal
    ? toModalOptions(options, false)
    : {};

  return {
    ...modalOptions,
    headerShown: options.header?.visible ?? false,
    header: Header ? () => <Header /> : undefined,
    title: options.title,
  };
};

const getNodeOptions = (
  node: NavigationNode,
): NavigationOptions | undefined => {
  if (node.type === 'screen') {
    return node.options;
  }

  const navigatorOptions = node.navigator.options;
  const referenceOptions = node.options;
  const modalScreenOptions = node.navigator.type === 'modal'
    ? node.navigator.children.find((child) => child.type === 'screen')?.options
    : undefined;
  const modalOptions = {
    ...modalScreenOptions?.modal,
    ...navigatorOptions?.modal,
    ...referenceOptions?.modal,
  };

  if (
    !navigatorOptions &&
    !referenceOptions &&
    Object.keys(modalOptions).length === 0
  ) {
    return undefined;
  }

  return {
    ...navigatorOptions,
    ...referenceOptions,
    ...(Object.keys(modalOptions).length > 0 ? { modal: modalOptions } : {}),
    header: {
      ...navigatorOptions?.header,
      ...referenceOptions?.header,
    },
    tabBar: {
      ...navigatorOptions?.tabBar,
      ...referenceOptions?.tabBar,
    },
  };
};

const getNodeName = (node: NavigationNode): string => {
  return node.type === 'screen'
    ? node.name
    : node.navigator.name;
};

export const StackBuilder: React.FC<StackBuilderProps> = ({
  navigator,
}) => {
  return (
    <Stack.Navigator
      screenOptions={getStackOptions(navigator.options)}
    >
      {navigator.children.map((child) => {
        const routeName = getNodeName(child);
        const nodeOptions = getNodeOptions(child);

        if (child.type === 'screen') {
          if (!child.component) {
            throw new Error(
              `Screen "${child.name}" has no component.`,
            );
          }

          const screen = buildScreen(child);

          return (
            <Stack.Screen
              key={`${navigator.name}:${screen.name}`}
              name={screen.name}
              component={screen.component}
              options={getStackOptions(nodeOptions ?? screen.options)}
            />
          );
        }

        return (
          <Stack.Screen
            key={`${navigator.name}:${routeName}`}
            name={routeName}
            options={getStackOptions(nodeOptions)}
          >
            {() => <NavigationNodeRenderer node={child} />}
          </Stack.Screen>
        );
      })}
    </Stack.Navigator>
  );
};
