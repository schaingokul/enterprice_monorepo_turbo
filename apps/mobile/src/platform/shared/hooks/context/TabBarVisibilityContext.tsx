import React, { createContext, useContext, useState, useCallback } from 'react';

interface TabBarContextType {
  routeVisibility: Record<string, boolean>;
  setRouteVisibility: (routeName: string, visible: boolean) => void;
}

const TabBarVisibilityContext = createContext<TabBarContextType>({
  routeVisibility: {},
  setRouteVisibility: () => {},
});

export const TabBarVisibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [routeVisibility, setRouteVisibilityState] = useState<Record<string, boolean>>({});

  const setRouteVisibility = useCallback((routeName: string, visible: boolean) => {
    setRouteVisibilityState(prev => ({ ...prev, [routeName]: visible }));
  }, []);

  return (
    <TabBarVisibilityContext.Provider value={{ routeVisibility, setRouteVisibility }}>
      {children}
    </TabBarVisibilityContext.Provider>
  );
};

export const useTabBarVisibilityStore = () => useContext(TabBarVisibilityContext);