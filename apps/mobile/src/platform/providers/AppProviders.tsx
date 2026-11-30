import React, {
  PropsWithChildren,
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


export const AppProviders = ({
  children,
}: PropsWithChildren) => {

  return (
    <PlatformBootstrap>

      <SafeAreaProvider>

        <DesignTokenProvider>

          <ReactQueryConfigProvider>

            <AppNavigationProvider>
              {children}
            </AppNavigationProvider>

          </ReactQueryConfigProvider>

        </DesignTokenProvider>

      </SafeAreaProvider>

    </PlatformBootstrap>
  );
};


const AppNavigationProvider = ({
  children,
}: PropsWithChildren) => {

  const navigationEngine =
    platform.dependencyContainer.resolve(
      NavigationDependencyKey.NavigationEngine,
    );

   const navigationRuntimeStore =
  platform.dependencyContainer.resolve(
    NavigationDependencyKey.NavigationRuntimeStore,
  ) as NavigationRuntimeStore;

const navigationRuntimeAcknowledgement =
  platform.dependencyContainer.resolve(
    NavigationDependencyKey.NavigationRuntimeAcknowledgement,
  ) as NavigationRuntimeAcknowledgement;

  const navigationStatePersistence =
    platform.dependencyContainer.resolve(
      NavigationDependencyKey.NavigationStatePersistence,
    );

  return (
    <NavigationProvider
      engine={navigationEngine}
      tree={appNavigationRootTree}
      runtimeStore={navigationRuntimeStore}
      runtimeAcknowledgement={navigationRuntimeAcknowledgement}
      statePersistence={navigationStatePersistence}
    >
      {children}
    </NavigationProvider>
  );
};
