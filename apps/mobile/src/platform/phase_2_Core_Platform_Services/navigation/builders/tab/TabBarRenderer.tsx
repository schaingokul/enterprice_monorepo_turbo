import React, { useMemo } from 'react';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { StyleSheet, View } from 'react-native';

import { createReactNavigationTabBarAdapter } from '../../adapters';
import type { Navigator } from '../../models';
import { TabBar } from '../../../../shared/components/navigation/TabBar';
import type { TabBarItem } from '../../../../shared/components/navigation/TabBar/TabBar.types';
import { useTabBarVisibilityStore } from '../../../../shared/hooks/context/TabBarVisibilityContext';
import {
  filterTabBarItems,
  getRootTabRouteNames,
  getTabBarVisibility,
} from './TabBuilderLogic';

interface ConnectedTabBarProps extends React.ComponentProps<typeof TabBar> {
  readonly routeName: string;
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  visible: {
    transform: [{ translateY: 0 }],
    opacity: 1,
  },
  hidden: {
    transform: [{ translateY: 100 }],
    opacity: 0,
  },
});

const ConnectedTabBar: React.FC<ConnectedTabBarProps> = ({
  routeName,
  ...props
}) => {
  const { routeVisibility } = useTabBarVisibilityStore();
  const runtimeVisibility = routeVisibility[routeName];
  const visible = runtimeVisibility ?? props.visible;

  return (
    <View style={[styles.container, visible ? styles.visible : styles.hidden]}>
      <TabBar {...props} visible={visible} />
    </View>
  );
};

export interface TabBarRendererProps {
  readonly navigator: Navigator;
  readonly navigationProps: BottomTabBarProps;
  readonly activeSubMenu: TabBarItem[] | null;
  readonly onCustomTabPress: (tab: TabBarItem) => boolean;
  readonly onNavigate: (routeName: string) => void | Promise<unknown>;
}

export const TabBarRenderer: React.FC<TabBarRendererProps> = ({
  navigator,
  navigationProps,
  activeSubMenu,
  onCustomTabPress,
  onNavigate,
}) => {
  const { routeVisibility } = useTabBarVisibilityStore();
  const rootRouteNames = useMemo(
    () => getRootTabRouteNames(navigator.children),
    [navigator.children],
  );
  const activeRoute = navigationProps.state.routes[navigationProps.state.index];

  if (!activeRoute) {
    return null;
  }

  const routeName =
    getFocusedRouteNameFromRoute(activeRoute) ?? activeRoute.name;
  const runtimeVisibility = routeVisibility[routeName];
  const baseVisibility = getTabBarVisibility(navigator, routeName);
  const visible = runtimeVisibility ?? baseVisibility;

  if (
    navigator.tabBar?.visible === false ||
    (baseVisibility === false && runtimeVisibility === undefined)
  ) {
    return null;
  }

  const tabBar = createReactNavigationTabBarAdapter(
    navigationProps,
    activeSubMenu,
    onCustomTabPress,
    onNavigate,
  );
  const tabs = filterTabBarItems(
    tabBar.tabs,
    rootRouteNames,
    activeSubMenu,
  );

  return (
    <ConnectedTabBar
      routeName={routeName}
      tabs={tabs}
      activeKey={tabBar.activeKey}
      onPress={tabBar.onPress}
      position={navigator.tabBar?.position ?? 'bottom'}
      variant={navigator.tabBar?.mode === 'floating' ? 'floating' : 'solid'}
      visible={visible}
      safeArea={{ enabled: true, edges: ['bottom'] }}
      keyboard={{ hideOnOpen: true }}
    />
  );
};
