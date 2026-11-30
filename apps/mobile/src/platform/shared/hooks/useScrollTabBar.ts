

import { useScreenOptions } from './useScreenOptions';
import { useScrollTabBar } from '../../phase_2_Core_Platform_Services/navigation/hooks/useScrollTabBar';


export const useScrollTabBars = () => {
  // 1. Get the working scroll props directly from your base hook
  const { scrollProps } = useScrollTabBar();
console.log("useScrollTabBar.ts file - scrollProps", scrollProps)
  // 2. Get the current visibility state from your screen options
  const { isTabBarVisible } = useScreenOptions();
console.log("useScrollTabBar.ts file - isTabBarVisible", isTabBarVisible)

  return {
    isTabBarVisible,
    scrollProps, // This correctly passes the active onScroll handler back to DesignLabScreen
  };
};
