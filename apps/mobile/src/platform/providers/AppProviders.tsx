import React, {
  PropsWithChildren,
  useState,
} from 'react';

import {
  PlatformBootstrap,
} from '../bootstrap/PlatformBootstrap';

import {
  DesignTokenProvider,
} from '../phase_1_Core_Foundation/designToken';

import {
  ReactQueryConfigProvider,
} from '../phase_1_Core_Foundation/reactQuery';

import {
  NavigationProvider,
} from '../phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';

import type {
  NavigationRuntimeStore,
} from '../phase_2_Core_Platform_Services/navigation/runtime/NavigationRuntimeStore';

import type {
  NavigationRuntimeAcknowledgement,
} from '../phase_2_Core_Platform_Services/navigation/runtime/NavigationRuntimeAcknowledgement';

import {
  appNavigationRootTree,
} from '../../hrms_app/navigation/appNavigationRootTree';

import {
  platform,
} from '../Platform';

import {
  NavigationDependencyKey,
} from '../phase_2_Core_Platform_Services/navigation/di/NavigationDependencyKey';

import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

import { ModalHostProvider } from '../phase_2_Core_Platform_Services/ModalEngine/providers/ModalHostProvider';
import { ApiProvider } from '../phase_1_Core_Foundation/api/providers/ApiProvider';
import { StateProvider } from '../phase_2_Core_Platform_Services/state/react/StateProvider';
import { NotificationProvider } from '../phase_2_Core_Platform_Services/notification/react/NotificationProvider';
import NotificationPressHandler from '../phase_2_Core_Platform_Services/notification/react/NotificationPressHandler';
import {
  LocationManagerProvider,
} from '../phase_2_Core_Platform_Services/locationManager/LocationManagerProvider';

export const AppProviders = ({
  children,
}: PropsWithChildren) => {

  return (
    <PlatformBootstrap>
      
      <NotificationPressHandler />

        <SafeAreaProvider>

          <LocationManagerProvider>

              <ApiProvider >

                <NotificationProvider>
                
                    <StateProvider>

                        <DesignTokenProvider>

                          <ReactQueryConfigProvider>

                            <ModalHostProvider >

                              <AppNavigationProvider>

                                {children}

                              </AppNavigationProvider>

                            </ModalHostProvider>

                          </ReactQueryConfigProvider>

                        </DesignTokenProvider>

                    </StateProvider>
                  
                </NotificationProvider>
                
              </ApiProvider>

            </LocationManagerProvider>
            
        </SafeAreaProvider>

    </PlatformBootstrap>
  );
};


// const AppNavigationProvider = ({
//   children,
// }: PropsWithChildren) => {

//   const navigationEngine =
//     platform.dependencyContainer.resolve(
//       NavigationDependencyKey.NavigationEngine,
//     );

//    const navigationRuntimeStore =
//   platform.dependencyContainer.resolve(
//     NavigationDependencyKey.NavigationRuntimeStore,
//   ) as NavigationRuntimeStore;

// const navigationRuntimeAcknowledgement =
//   platform.dependencyContainer.resolve(
//     NavigationDependencyKey.NavigationRuntimeAcknowledgement,
//   ) as NavigationRuntimeAcknowledgement;

//   const navigationStatePersistence =
//     platform.dependencyContainer.resolve(
//       NavigationDependencyKey.NavigationStatePersistence,
//     );

//   return (
//     <NavigationProvider
//       engine={navigationEngine}
//       tree={appNavigationRootTree}
//       runtimeStore={navigationRuntimeStore}
//       runtimeAcknowledgement={navigationRuntimeAcknowledgement}
//       statePersistence={navigationStatePersistence}
//     >
//       {children}
//     </NavigationProvider>
//   );
// };

const AppNavigationProvider = ({
  children,
}: PropsWithChildren) => {

  const [
    navigationDependencies,
  ] = useState(() => {

    console.log('[Navigation] Resolving dependencies');

    return {
      engine: platform.dependencyContainer.resolve(
        NavigationDependencyKey.NavigationEngine,
      ),

      runtimeStore: platform.dependencyContainer.resolve(
        NavigationDependencyKey.NavigationRuntimeStore,
      ) as NavigationRuntimeStore,

      runtimeAcknowledgement: platform.dependencyContainer.resolve(
        NavigationDependencyKey.NavigationRuntimeAcknowledgement,
      ) as NavigationRuntimeAcknowledgement,

      statePersistence: platform.dependencyContainer.resolve(
        NavigationDependencyKey.NavigationStatePersistence,
      ),
    };
  });

  return (
    <NavigationProvider
      engine={navigationDependencies.engine}
      tree={appNavigationRootTree}
      runtimeStore={navigationDependencies.runtimeStore}
      runtimeAcknowledgement={navigationDependencies.runtimeAcknowledgement}
      statePersistence={navigationDependencies.statePersistence}
    >
      {children}
    </NavigationProvider>
  );
};