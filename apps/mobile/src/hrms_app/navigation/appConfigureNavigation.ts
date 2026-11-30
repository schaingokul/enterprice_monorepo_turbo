import {
  platform,
} from '../../platform/Platform';

import {
  NavigationDependencyKey,
} from '../../platform/phase_2_Core_Platform_Services/navigation/di/NavigationDependencyKey';

import {
  NavigationEngine,
} from '../../platform/phase_2_Core_Platform_Services/navigation/engine/NavigationEngine';

import {
  appNavigationRootTree,
} from './appNavigationRootTree';

// import {
//   hrmsTransitionTree,
// } from './hrmsTransitionTree';


export interface ApplicationNavigationConfiguration {
  engine: NavigationEngine;
  tree: typeof appNavigationRootTree;
}

export function appConfigureNavigation(): ApplicationNavigationConfiguration {
  const engine =
    platform.dependencyContainer.resolve(
      NavigationDependencyKey.NavigationEngine,
    );

    //  const transitionTreeRegistry =
    // platform.dependencyContainer.resolve(
    //   NavigationDependencyKey.TransitionTreeRegistry,
    // );

  // --------------------------------------------
  // 3. Register HRMS Transition Tree
  // --------------------------------------------

  // transitionTreeRegistry.register(
  //   hrmsTransitionTree,
  // );

  return {
    engine,
    tree: appNavigationRootTree,
  };
}