import React, { useCallback, useState } from 'react';
import {
  createBottomTabNavigator,
  type BottomTabBarProps,
  type BottomTabNavigationOptions,
} from '@react-navigation/bottom-tabs';

import type { NavigationNode, NavigationOptions, TabNavigator } from '../models';
import { useNavigationEngine } from '../providers/NavigationEngineContext';
import { buildScreen } from './ScreenBuilder';
import { NestedNavigator } from './NestedNavigator';
import { TabBarRenderer } from './tab/TabBarRenderer';
import {
  getSubMenuForRoute,
  handleCustomTabPress,
  type ActiveTabSubMenu,
} from './tab/TabBuilderLogic';

const Tab = createBottomTabNavigator();

const hiddenSubTabOptions = {
  tabBarButton: () => null,
  tabBarVisible: false,
} as BottomTabNavigationOptions;

export interface TabBuilderProps {
  readonly navigator: TabNavigator;
}

const getTabOptions = (
  options?: NavigationOptions,
): BottomTabNavigationOptions => {
  if (!options) {
    return { headerShown: false };
  }

  return {
    headerShown: options.header?.visible ?? false,
    title: options.title,
  };
};

const renderNode = (child: NavigationNode): React.ReactElement => {
  if (child.type === 'screen') {
    const screen = buildScreen(child);

    return (
      <Tab.Screen
        key={screen.name}
        name={screen.name}
        component={screen.component}
        options={getTabOptions(screen.options)}
      />
    );
  }

  return (
    <Tab.Screen
      key={child.navigator.name}
      name={child.navigator.name}
      options={getTabOptions(child.navigator.options)}
    >
      {() => <NestedNavigator navigator={child.navigator} />}
    </Tab.Screen>
  );
};

export const TabBuilder: React.FC<TabBuilderProps> = ({ navigator }) => {
  const [selectedSubMenu, setSelectedSubMenu] = useState<ActiveTabSubMenu | null>(null);
  const navigationEngine = useNavigationEngine();

  const requestNavigation = useCallback(
    (routeName: string) => {
      navigationEngine.navigate(routeName)
        .then((result) => {
          if (!result.success) {
            console.warn(
              `[TabBuilder] Navigation to "${routeName}" was blocked: ${result.reason ?? 'unknown reason'}`,
            );
          }
        })
        .catch((error: unknown) => {
          console.warn(`[TabBuilder] Navigation to "${routeName}" failed.`, error);
        });
    },
    [navigationEngine],
  );
  const clearSelectedSubMenu = useCallback(() => {
    setSelectedSubMenu(null);
  }, []);

  const renderTabBar = useCallback(
    (navigationProps: BottomTabBarProps) => {
      const activeRoute = navigationProps.state.routes[navigationProps.state.index];
      const routeSubMenu = activeRoute
        ? getSubMenuForRoute(navigator, activeRoute.name)
        : null;
      const waitingForSubRoute = activeRoute && selectedSubMenu &&
        activeRoute.name === selectedSubMenu.originRouteName;
      const activeSubMenu = routeSubMenu ?? (
        waitingForSubRoute ? selectedSubMenu.items : null
      );

      return (
        <TabBarRenderer
          navigator={navigator}
          navigationProps={navigationProps}
          activeSubMenu={activeSubMenu}
          onSubMenuRouteResolved={
            selectedSubMenu && routeSubMenu
              ? clearSelectedSubMenu
              : undefined
          }
          onNavigate={requestNavigation}
          onCustomTabPress={(tab) =>
            handleCustomTabPress(tab, {
              navigator,
              currentRouteName: activeRoute?.name ?? '',
              navigate: requestNavigation,
              setActiveSubMenu: (selection) => setSelectedSubMenu(selection),
            })
          }
        />
      );
    },
    [clearSelectedSubMenu, navigator, requestNavigation, selectedSubMenu],
  );

  return (
    <Tab.Navigator
      screenOptions={getTabOptions(navigator.options)}
      tabBar={navigator.tabBar?.visible === false ? () => null : renderTabBar}
    >
      {navigator.children.map(renderNode)}

      {navigator.children.flatMap((child) => {
        if (child.type !== 'screen' || !child.subTabs?.length) {
          return [];
        }

        return child.subTabs
          .filter((subTab) =>
            subTab.name !== 'back_to_main' && Boolean(subTab.component),
          )
          .map((subTab) => {
            const screen = buildScreen(subTab);

            return (
              <Tab.Screen
                key={screen.name}
                name={screen.name}
                component={screen.component}
                options={{
                  ...getTabOptions(screen.options),
                  ...hiddenSubTabOptions,
                }}
              />
            );
          });
      })}
    </Tab.Navigator>
  );
};
