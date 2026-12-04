import React, {
  PropsWithChildren,
  useEffect,
  useState,
} from 'react';

import {
  StyleSheet,
  View,
} from 'react-native';

import {
  platform,
} from '../Platform';

import {
  configureNavigation,
} from '../../hrms_app/bootstrap/configureNavigation';

import {
  ConfigurationConfigure,
} from '../../hrms_app/bootstrap/ConfigurationConfigure';

import {
  StateConfigure,
} from '../../hrms_app/bootstrap/StateConfigure';

import {
  testUserState,
} from '../../hrms_app/stateManagment/testUserState';

import {
  runTests,
} from '../../hrms_app/navigation/tests/NavigationPolicyTest';

import {
  TenantConfigure,
} from '../../hrms_app/bootstrap/TenantConfigure';

import {
  TenantDependencyKey,
} from '../../platform/phase_3_Identity_And_Access/tenant/di/TenantDependencyKey';

import {
  StartupErrorScreen,
} from './StartupErrorScreen';

import {
  getPlatformStartupErrorMessage,
} from './errors/PlatformStartupErrorMessage';
import { ApplicationConfigure } from '../../hrms_app/bootstrap/ApplicationConfigure';


export const PlatformBootstrap = ({
  children,
}: PropsWithChildren) => {

  const [
    initialized,
    setInitialized,
  ] = useState(false);

  const [
    initializationError,
    setInitializationError,
  ] = useState<string | null>(null);

  const [
    tenantInactive,
    setTenantInactive,
  ] = useState(false);


  useEffect(() => {

      console.log('[PlatformBootstrap] MOUNT');

    let mounted = true;

    let unsubscribeTenant:
      (() => void) | undefined;


    const initializePlatform =
      async () => {

        try {

          console.log(
            '[PlatformBootstrap] Configuring application',
          );


          // configureNavigation(
          //   platform.dependencyContainer,
          // );


          // ConfigurationConfigure(
          //   platform.dependencyContainer,
          // );


          // TenantConfigure(
          //   platform.dependencyContainer,
          //   platform.engineRegister,
          // );


          StateConfigure(
            platform.dependencyContainer,
          );


          ApplicationConfigure(
            platform.dependencyContainer,
            platform.engineRegister,
          );

          await runTests();


          console.log(
            '[PlatformBootstrap] Initializing platform',
          );


          await platform.initialize();


          const tenantEngine =
            platform.dependencyContainer.resolve(
              TenantDependencyKey.TenantEngine,
            );


          if (mounted) {

            setTenantInactive(
              tenantEngine.getCurrentTenant()?.status !== 'active',
            );
          }


          console.log(
            '[Tenant Test] TenantEngine:',
            tenantEngine,
          );


          console.log(
            '[Tenant Test] Context:',
            tenantEngine.getContext(),
          );


          console.log(
            '[Tenant Test] Has Tenant:',
            tenantEngine.hasTenant(),
          );


          unsubscribeTenant =
            tenantEngine.onTenantChanged(
              (tenant) => {

                console.log(
                  '[PlatformBootstrap] Tenant changed:',
                  tenant,
                );


                if (!mounted) {
                  return;
                }


                const inactive =
                  tenant === null ||
                  tenant.status !== 'active';


                console.log(
                  '[PlatformBootstrap] Tenant inactive:',
                  inactive,
                );


                setTenantInactive(
                  inactive,
                );

              },
            );


          if (mounted) {

            console.log(
              '[PlatformBootstrap] Platform initialized',
            );

            setInitialized(true);
          }


          try {

            await testUserState();

          } catch (error) {

            console.error(
              '[PlatformBootstrap] State initialization failed:',
              error,
            );
          }


        } catch (error) {

          console.error(
            '[PlatformBootstrap] Initialization failed',
            error,
          );


          if (mounted) {

            const message =
              getPlatformStartupErrorMessage(
                error,
              );

            setInitializationError(
              message,
            );
          }
        }
      };


    void initializePlatform();


    return () => {
       console.log('[PlatformBootstrap] UNMOUNT');

      mounted = false;

      unsubscribeTenant?.();

      // void platform.dispose();
    };

  }, []);


  if (initializationError) {

    return (
      <StartupErrorScreen
        message={initializationError}
      />
    );
  }


  if (!initialized) {

    return null;
  }


  return (
    <View style={styles.container}>

      {children}

      {tenantInactive && (
        <View style={styles.tenantLock}>

          <StartupErrorScreen
            message="Your organization is currently inactive."
          />

        </View>
      )}

    </View>
  );
};


const styles = StyleSheet.create({

  container: {
    flex: 1,
  },

  tenantLock: {
    ...StyleSheet.absoluteFill,
  },

});