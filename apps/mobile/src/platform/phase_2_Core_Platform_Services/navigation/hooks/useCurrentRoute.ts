import { useEffect, useState } from 'react';

import { navigationRef } from '../services/NavigationRef';

export function useCurrentRoute(): string | undefined {
  const [routeName, setRouteName] = useState<
    string | undefined
  >(() => {
    if (!navigationRef.isReady()) {
      return undefined;
    }

    return navigationRef.getCurrentRoute()?.name;
  });

  useEffect(() => {
    const unsubscribe =
      navigationRef.addListener(
        'state',
        () => {
          if (!navigationRef.isReady()) {
            return;
          }

          setRouteName(
            navigationRef.getCurrentRoute()?.name,
          );
        },
      );

    return unsubscribe;
  }, []);

  return routeName;
}