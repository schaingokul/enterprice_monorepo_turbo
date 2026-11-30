import React from 'react';
import type { ComponentType, ReactNode } from 'react';

import {
  createDrawerNavigator,
  type DrawerContentComponentProps,
  type DrawerNavigationOptions,
} from '@react-navigation/drawer';

import type {
  DrawerNavigator,
  NavigationNode,
  NavigationOptions,
} from '../models';

import {
  NestedNavigator,
} from './NestedNavigator';
import { buildScreen } from './ScreenBuilder';

const Drawer =
  createDrawerNavigator();

type DrawerContentRenderer = (
  props: DrawerContentComponentProps,
) => ReactNode;

const drawerContentRenderers = new WeakMap<object, DrawerContentRenderer>();

const getDrawerContentRenderer = (
  Content: ComponentType<any>,
): DrawerContentRenderer => {
  const cacheKey = Content as object;
  const cached = drawerContentRenderers.get(cacheKey);

  if (cached) {
    return cached;
  }

  const renderer: DrawerContentRenderer = (props) =>
    React.createElement(Content, props);
  drawerContentRenderers.set(cacheKey, renderer);
  return renderer;
};

const toDrawerOptions = (
  options?: NavigationOptions,
): DrawerNavigationOptions => {
  const Header = options?.header?.component;

  return {
    headerShown: options?.header?.visible ?? true,
    header: Header ? () => <Header /> : undefined,
    title: options?.title,
  };
};

const mergeOptions = (
  navigatorOptions?: NavigationOptions,
  nodeOptions?: NavigationOptions,
): NavigationOptions | undefined => {
  if (!navigatorOptions && !nodeOptions) {
    return undefined;
  }

  return {
    ...navigatorOptions,
    ...nodeOptions,
    header: {
      ...navigatorOptions?.header,
      ...nodeOptions?.header,
    },
  };
};

export interface DrawerBuilderProps {
  navigator: DrawerNavigator;
}

export const DrawerBuilder: React.FC<
  DrawerBuilderProps
> = ({ navigator }) => {
  const DrawerContent = navigator.drawerContent;

  return (
    <Drawer.Navigator
      screenOptions={{
        ...toDrawerOptions(navigator.options),
        drawerStyle: {
          width: navigator.drawerWidth ?? 300,
          backgroundColor: 'transparent',
          borderTopRightRadius: 12,
          borderBottomRightRadius: 12,
        },
        overlayColor: 'rgba(0, 0, 0, 0.55)',
      }}
      drawerContent={
        DrawerContent
          ? getDrawerContentRenderer(DrawerContent)
          : undefined
      }
    >
      {navigator.children.map(
        (child: NavigationNode) => {
          if (child.type === 'screen') {
            const screen = buildScreen(child);

            return (
              <Drawer.Screen
                key={screen.name}
                name={screen.name}
                component={screen.component}
                options={toDrawerOptions(screen.options)}
              />
            );
          }

          return (
            <Drawer.Screen
              key={child.navigator.name}
              name={child.navigator.name}
              options={toDrawerOptions(
                mergeOptions(child.navigator.options, child.options),
              )}
            >
              {() => <NestedNavigator navigator={child.navigator} />}
            </Drawer.Screen>
          );
        },
      )}
    </Drawer.Navigator>
  );
};
