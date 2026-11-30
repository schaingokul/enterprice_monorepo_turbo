
    // import { useRoute } from '@react-navigation/native';
    // import { mainTabNavigator } from '../../../hrms_app/navigation/stacks/mainTabNavigator/mainTabNavigator';


    // export const useScreenOptions = () => {
    // const route = useRoute();
    // const currentRouteName = route.name;

    // // Find the matching screen config from your JSON tree
    // const screenConfig:any = mainTabNavigator.children?.find(
    //     (child:any) => child.name === currentRouteName
    // );

    // // 🎯 Master Switch Logic:
    // // If the root navigator tab bar is explicitly false, it overrides everything (returns false).
    // // Otherwise, it checks the screen-level option, falling back to global/default.
    // const globalTabBarVisible = mainTabNavigator.tabBar?.visible;
    
    // const isTabBarVisible = 
    //     globalTabBarVisible === false 
    //     ? false 
    //     : (screenConfig?.options?.tabBar?.visible ?? globalTabBarVisible ?? true);

    // const isHeaderVisible = screenConfig?.options?.header?.visible ?? true;

    // return {
    //     isTabBarVisible,
    //     isHeaderVisible,
    //     subTabs: screenConfig?.subTabs || [],
    // };
    // };
    
import { useRoute, useNavigation } from '@react-navigation/native';
import { mainTabNavigator } from '../../../hrms_app/navigation/stacks/mainTabNavigator/mainTabNavigator';
import { useTabBarVisibilityStore } from './context/TabBarVisibilityContext';

export const useScreenOptions = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { routeVisibility } = useTabBarVisibilityStore();

  // 🎯 Dynamically resolve the true active route name across navigators
  const getActiveRouteName = () => {
    try {
      const state = navigation.getState?.() || navigation.getState?.();
      if (!state) return route.name;
      
      let current: any = state;
      while (current.routes && current.index !== undefined) {
        const activeRoute = current.routes[current.index];
        if (!activeRoute) break;
        current = activeRoute;
      }
      return current.name || route.name;
    } catch {
      return route.name;
    }
  };

  const currentRouteName = getActiveRouteName();

  // Find the matching screen config from your JSON tree
  const screenConfig: any = mainTabNavigator.children?.find(
    (child: any) => child.name === currentRouteName
  );

  const globalTabBarVisible = mainTabNavigator.tabBar?.visible;
  
  const baseTabBarVisible = 
    globalTabBarVisible === false 
    ? false 
    : (screenConfig?.options?.tabBar?.visible ?? globalTabBarVisible ?? true);

  const runtimeVisibility = routeVisibility[currentRouteName];

  // 🎯 Master Override: Check if a runtime scroll event updated this route's visibility
  const isTabBarVisible = 
    runtimeVisibility !== undefined 
    ? runtimeVisibility 
    : baseTabBarVisible;

  // 🔍 Detailed Debug Logs for Visibility Store & Route State
  console.log('👁️ [useScreenOptions Debugs]', {
    activeRoute: currentRouteName,
    baseTabBarVisible,
    runtimeVisibilityFromStore: runtimeVisibility,
    finalIsTabBarVisible: isTabBarVisible,
    allStoreValues: routeVisibility,
  });

  const isHeaderVisible = screenConfig?.options?.header?.visible ?? true;

  return {
    isTabBarVisible,
    isHeaderVisible,
    subTabs: screenConfig?.subTabs || [],
  };
};