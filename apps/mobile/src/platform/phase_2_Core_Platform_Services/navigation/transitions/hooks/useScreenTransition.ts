import { useEffect } from 'react';
import { useRoute } from '@react-navigation/native';

import { NavigationDependencyKey } from '../../di/NavigationDependencyKey';
import { platform } from '../../../../Platform';
import type { ScreenTransitionConfig } from '../TransitionConfig';
import type { TransitionRegistry } from '../TransitionRegistry';
import { useNativeScreenTransition } from '../adapters/native/useNativeScreenTransition';

/**
 * Creates a native screen controller and registers it while the
 * corresponding React Navigation route is mounted.
 */
export function useScreenTransition(
  config?: ScreenTransitionConfig,
) {
  const route = useRoute();
  const transition = useNativeScreenTransition(
    config ?? { enabled: false },
  );

  useEffect(() => {
    if (!config?.enabled) {
      return undefined;
    }

    const registry = platform.dependencyContainer.resolve(
      NavigationDependencyKey.TransitionRegistry,
    ) as TransitionRegistry;

    return registry.register(
      {
        routeName: route.name,
        routeKey: route.key,
      },
      transition.controller,
    );
  }, [config?.enabled, route.key, route.name, transition.controller]);

  return transition;
}
