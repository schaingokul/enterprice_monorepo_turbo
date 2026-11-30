import {
  DependencyContainer,
} from '../../platform/phase_1_Core_Foundation/dependency/DependencyContainer';

import {
  registerNavigationDependencies,
} from '../../platform/phase_2_Core_Platform_Services/navigation/di/registerNavigationDependencies';

import {
  NavigationDependencyKey,
} from '../../platform/phase_2_Core_Platform_Services/navigation/di/NavigationDependencyKey';

import {
  appNavigationRootTree,
} from '../navigation/appNavigationRootTree';

import {
  AppNavigationSecurityProvider,
} from '../navigation/security/AppNavigationSecurityProvider';

export function configureNavigation(

  container: DependencyContainer,

): void {

  if (
    container.has(
      NavigationDependencyKey.NavigationEngine,
    )
  ) {

    console.log(
      '[configureHRMS] Navigation dependencies already registered',
    );

    return;
  }


  console.log(
    '[configureHRMS] Registering navigation dependencies',
  );


  registerNavigationDependencies(

    container,
    {
      rootNavigatorName: appNavigationRootTree.root.name,
      securityContextProvider: new AppNavigationSecurityProvider(),
    },

  );

}
