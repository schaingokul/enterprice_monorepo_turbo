
import React, {
  PropsWithChildren,
  useEffect,
  useState,
} from 'react';

import {
  StyleSheet,
  View,
} from 'react-native';

import { platform } from '../Platform';

import {
  TenantDependencyKey,
} from '../../platform/phase_3_Identity_And_Access/tenant/di/TenantDependencyKey';

import {
  StartupErrorScreen,
} from './StartupErrorScreen';

import {
  getPlatformStartupErrorMessage,
} from './errors/PlatformStartupErrorMessage';

import {
  ApplicationConfigure,
} from '../../hrms_app/bootstrap/ApplicationConfigure';

import type {
  TenantContext,
} from '../../platform/phase_3_Identity_And_Access/tenant/models/TenantContext';

// --------------------------------------------------
// APPLICATION CONFIGURATION GUARD
// --------------------------------------------------

const isTenantInactive = (
  context: TenantContext,
): boolean => {
  return (
    context.initialized &&
    context.tenant?.status === 'inactive'
  );
};

let applicationConfigured = false;

const configureApplicationOnce = (): void => {
  if (applicationConfigured) {
    return;
  }

  console.log(
    '[PlatformBootstrap] Configuring application',
  );

  ApplicationConfigure(
    platform.dependencyContainer,
    platform.engineRegister,
  );

  // Mark as configured only after successful completion.
  applicationConfigured = true;

  console.log(
    '[PlatformBootstrap] Application configuration completed',
  );
};

// --------------------------------------------------
// PLATFORM BOOTSTRAP
// --------------------------------------------------

export const PlatformBootstrap = ({
  children,
}: PropsWithChildren) => {

  const [initialized, setInitialized] = useState(false);

  const [initializationError, setInitializationError] =
    useState<string | null>(null);

  const [tenantInactive, setTenantInactive] = useState(false);

  // ------------------------------------------------
  // PLATFORM INITIALIZATION
  // ------------------------------------------------

  useEffect(() => {
    console.log('[PlatformBootstrap] MOUNT');

    let mounted = true;

    let unsubscribeTenant: (() => void) | undefined;

   const updateTenantStatus = (
      context: TenantContext,
    ): void => {
      if (!mounted) {
        return;
      }

      const inactive = isTenantInactive(context);

      console.log(
        '[PlatformBootstrap] Tenant context:',
        {
          initialized: context.initialized,
          tenantStatus: context.tenant?.status ?? null,
          inactive,
        },
      );

      setTenantInactive(inactive);
    };
    const initializePlatform = async (): Promise<void> => {
      try {

        // STEP 1: Configure application.
        configureApplicationOnce();

        // STEP 2: Initialize Platform and all engines.
        console.log(
          '[PlatformBootstrap] Initializing platform',
        );

        await platform.initialize();

        // Prevent continuing after component unmount.
        if (!mounted) {
          return;
        }

        console.log(
          '[PlatformBootstrap] Platform initialization completed',
        );

        // STEP 3: Resolve TenantEngine.
        const tenantEngine =
          platform.dependencyContainer.resolve(
            TenantDependencyKey.TenantEngine,
          );

        // STEP 4: Subscribe to tenant changes.
        unsubscribeTenant =
          tenantEngine.onTenantChanged((tenant) => {
            if (!mounted) {
              return;
            }
            const context: TenantContext =
              tenantEngine.getContext();

            updateTenantStatus(context);
          });

          // STEP 5: Read initial tenant context.
        const initialContext: TenantContext =
          tenantEngine.getContext();

        updateTenantStatus(initialContext);

      // 6. Application ready.
            if (mounted) {
              console.log('[PlatformBootstrap] Application ready');
              setInitialized(true);
            }

      } catch (error) {

        console.error(
          '[PlatformBootstrap] Initialization failed',
          error,
        );

        if (mounted) {
        
          setInitializationError(
          getPlatformStartupErrorMessage(error),
        );
        }
      }
    };

    void initializePlatform();

    // ----------------------------------------------
    // CLEANUP
    // ----------------------------------------------

    return () => {
      console.log('[PlatformBootstrap] UNMOUNT');

      mounted = false;

      // Remove tenant subscription.
      unsubscribeTenant?.();

      unsubscribeTenant = undefined;

      // IMPORTANT:
      // Do not dispose the singleton Platform here.
      // React Strict Mode may execute this cleanup
      // and initialize the effect again.
    };

  }, []);

  // ------------------------------------------------
  // STARTUP ERROR
  // ------------------------------------------------

  if (initializationError) {
    return (
      <StartupErrorScreen
        message={initializationError}
      />
    );
  }

  // ------------------------------------------------
  // STARTUP LOADING
  // ------------------------------------------------

  if (!initialized) {
    return null;
  }

  // ------------------------------------------------
  // APPLICATION CONTENT
  // ------------------------------------------------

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

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({

  container: {
    flex: 1,
  },

  tenantLock: {
    ...StyleSheet.absoluteFill,
    zIndex: 999,
  },

});


// import React, {
//   PropsWithChildren,
//   useEffect,
//   useState,
// } from 'react';

// import {
//   StyleSheet,
//   View,
// } from 'react-native';

// import {
//   platform,
// } from '../Platform';

// import {
//   configureNavigation,
// } from '../../hrms_app/bootstrap/configureNavigation';

// import {
//   ConfigurationConfigure,
// } from '../../hrms_app/bootstrap/ConfigurationConfigure';

// import {
//   StateConfigure,
// } from '../../hrms_app/bootstrap/StateConfigure';

// import {
//   testUserState,
// } from '../../hrms_app/stateManagment/testUserState';

// import {
//   runTests,
// } from '../../hrms_app/navigation/tests/NavigationPolicyTest';

// import {
//   TenantConfigure,
// } from '../../hrms_app/bootstrap/TenantConfigure';

// import {
//   TenantDependencyKey,
// } from '../../platform/phase_3_Identity_And_Access/tenant/di/TenantDependencyKey';

// import {
//   StartupErrorScreen,
// } from './StartupErrorScreen';

// import {
//   getPlatformStartupErrorMessage,
// } from './errors/PlatformStartupErrorMessage';
// import { ApplicationConfigure } from '../../hrms_app/bootstrap/ApplicationConfigure';


// export const PlatformBootstrap = ({
//   children,
// }: PropsWithChildren) => {

//   const [
//     initialized,
//     setInitialized,
//   ] = useState(false);

//   const [
//     initializationError,
//     setInitializationError,
//   ] = useState<string | null>(null);

//   const [
//     tenantInactive,
//     setTenantInactive,
//   ] = useState(false);


//   useEffect(() => {

//     console.log('[PlatformBootstrap] MOUNT');

//     let mounted = true;

//     let unsubscribeTenant:
//       (() => void) | undefined;


//     const initializePlatform =
//       async () => {

//         try {

//           console.log(
//             '[PlatformBootstrap] Configuring application',
//           );


//           // configureNavigation(
//           //   platform.dependencyContainer,
//           // );


//           // ConfigurationConfigure(
//           //   platform.dependencyContainer,
//           // );


//           // TenantConfigure(
//           //   platform.dependencyContainer,
//           //   platform.engineRegister,
//           // );


//           // StateConfigure(
//           //   platform.dependencyContainer,
//           // );


//           ApplicationConfigure(
//             platform.dependencyContainer,
//             platform.engineRegister,
//           );

//           // await runTests();


//           console.log(
//             '[PlatformBootstrap] Initializing platform',
//           );


//           await platform.initialize();


//           const tenantEngine =
//             platform.dependencyContainer.resolve(
//               TenantDependencyKey.TenantEngine,
//             );


//           if (mounted) {

//             setTenantInactive(
//               tenantEngine.getCurrentTenant()?.status !== 'active',
//             );
//           }

//           console.log(
//             '[Tenant Test] TenantEngine:',
//             tenantEngine,
//           );

//           console.log(
//             '[Tenant Test] Context:',
//             tenantEngine.getContext(),
//           );

//           console.log(
//             '[Tenant Test] Has Tenant:',
//             tenantEngine.hasTenant(),
//           );

//           unsubscribeTenant =
//             tenantEngine.onTenantChanged(
//               (tenant) => {

//                 console.log(
//                   '[PlatformBootstrap] Tenant changed:',
//                   tenant,
//                 );

//                 if (!mounted) {
//                   return;
//                 }

//                 const inactive =
//                   tenant === null ||
//                   tenant.status !== 'active';

//                 console.log(
//                   '[PlatformBootstrap] Tenant inactive:',
//                   inactive,
//                 );

//                 setTenantInactive(
//                   inactive,
//                 );
//               },
//             );

//           if (mounted) {
//             console.log(
//               '[PlatformBootstrap] Platform initialized',
//             );

//             setInitialized(true);
//           }

//         } catch (error) {

//           console.error(
//             '[PlatformBootstrap] Initialization failed',
//             error,
//           );


//           if (mounted) {

//             const message =
//               getPlatformStartupErrorMessage(
//                 error,
//               );

//             setInitializationError(
//               message,
//             );
//           }
//         }
//       };


//     void initializePlatform();


//     return () => {
//        console.log('[PlatformBootstrap] UNMOUNT');

//       mounted = false;

//       unsubscribeTenant?.();

//       // void platform.dispose();
//     };

//   }, []);


//   if (initializationError) {

//     return (
//       <StartupErrorScreen
//         message={initializationError}
//       />
//     );
//   }


//   if (!initialized) {

//     return null;
//   }


//   return (
//     <View style={styles.container}>

//       {children}

//       {tenantInactive && (
//         <View style={styles.tenantLock}>

//           <StartupErrorScreen
//             message="Your organization is currently inactive."
//           />

//         </View>
//       )}

//     </View>
//   );
// };


// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//   },

//   tenantLock: {
//     ...StyleSheet.absoluteFill,
//   },

// });