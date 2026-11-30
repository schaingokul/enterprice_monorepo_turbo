// import type {
//   BottomTabBarProps,
// } from '@react-navigation/bottom-tabs';

// import type {
//   TabBarItem,
// } from '../../../shared/components/navigation/TabBar/TabBar.types';

// export interface ReactNavigationTabBarAdapterResult {
//   tabs: TabBarItem[];
//   activeKey: string;
//   onPress: (tab: TabBarItem) => void;
// }

// export const createReactNavigationTabBarAdapter = (
//   props: BottomTabBarProps,
// ): ReactNavigationTabBarAdapterResult => {
//   const { state, descriptors, navigation, } = props;

//     console.log(
//     '[TabBarAdapter] state:',
//     {
//       index: state.index,
//       routes: state.routes.map(route => route.name),
//     },
//   );


//   const tabs: TabBarItem[] =
//     state.routes.map(route => ({
//       key: route.name,
//       label: route.name,
//     }));

//      console.log(
//     '[TabBarAdapter] tabs:',
//     tabs,
//   );

//   const activeRoute =
//     state.routes[state.index];

//      console.log(
//     '[TabBarAdapter] activeRoute:',
//     activeRoute?.name,
//   );

//   if (!activeRoute) {
//     throw new Error(
//       'ReactNavigationTabBarAdapter: Active tab route not found.',
//     );
//   }

//   return {
//     tabs,

//     activeKey:
//       activeRoute.name,

//     onPress: tab => {
//       console.log(
//         '[TabBarAdapter] tab pressed:',
//         tab.key,
//       );
//       navigation.navigate(tab.key);
//     },
//   };
// };


import type {
  BottomTabBarProps,
} from '@react-navigation/bottom-tabs';

import type {
  TabBarItem,
} from '../../../shared/components/navigation/TabBar/TabBar.types';

export interface ReactNavigationTabBarAdapterResult {
  tabs: TabBarItem[];
  activeKey: string;
  onPress: (tab: TabBarItem) => void;
}

export const createReactNavigationTabBarAdapter = (
  props: BottomTabBarProps,
  customSubMenuTabs?: TabBarItem[] | null,
  onCustomTabPress?: (tab: TabBarItem) => boolean,
  onNavigate?: (routeName: string) => void | Promise<unknown>,
): ReactNavigationTabBarAdapterResult => {
  const { state, descriptors, navigation } = props;

  // 1. Map route metadata from React Navigation descriptors
  const tabs: TabBarItem[] = customSubMenuTabs ?? state.routes.map((route) => {
    const { options } = descriptors[route.key];

    const label =
      typeof options.tabBarLabel === 'string'
        ? options.tabBarLabel
        : options.title !== undefined
        ? options.title
        : route.name;

    return {
      key: route.name,
      label,
      // You can extend your TabBarItem type to accept these properties:
      icon: options.tabBarIcon,
      badge: options.tabBarBadge,
    };
  });

  const activeRoute = state.routes[state.index];

  // 🎯 Correctly calculate activeKey during sub-menus
  let currentActiveKey = activeRoute.name;
  if (customSubMenuTabs) {
    const matchingSubTab = customSubMenuTabs.find((sub) => sub.key === activeRoute.name);
    currentActiveKey = matchingSubTab ? matchingSubTab.key : (customSubMenuTabs[0]?.key ?? '');
  }

  if (!activeRoute) {
    throw new Error(
      'ReactNavigationTabBarAdapter: Active tab route not found.',
    );
  }

  return {
    tabs,
    activeKey: currentActiveKey,
    onPress: (tab) => {

      if (onCustomTabPress) {
        const handled = onCustomTabPress(tab);
        if (handled) return;
      }

      const routeExists = state.routes.find((r) => r.name === tab.key);
      if (!routeExists) return; // Guard clause for custom non-route action keys

      const isFocused = activeRoute.name === tab.key;

      const event = navigation.emit({
        type: 'tabPress',
        target: routeExists.key,
        canPreventDefault: true,
      });

      if (!isFocused && !event.defaultPrevented) {
        if (onNavigate) {
          onNavigate(tab.key);
        } else {
          navigation.navigate(tab.key);
        }
      }
    },
  };
};
