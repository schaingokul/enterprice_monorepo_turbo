// import React, {
//   createContext,
//   useCallback,
//   useContext,
//   useEffect,
//   useState,
//     useRef,
// } from 'react';

// import {
//   NavigationContainer,
// } from '@react-navigation/native';

// import {
//   NavigationEngine,
// } from '../engine/NavigationEngine';

// import {
//   NavigationTree,
// } from '../models';

// import {
//   navigationRef,
// } from '../services/NavigationRef';

// import {
//   NavigationRenderer,
// } from './NavigationRenderer';

// import {
//   NavigationStatePersistence,
// } from '../services/NavigationStatePersistence';

// import { TabBarVisibilityProvider } from '../../../shared/hooks/context/TabBarVisibilityContext'; // Adjust path if needed to match your folder structure
// import { NavigationRuntimeStore } from '../runtime/NavigationRuntimeStore';
// import { NavigationRuntimeAcknowledgement } from '../runtime/NavigationRuntimeAcknowledgement';

// export interface NavigationProviderProps {
//   engine: NavigationEngine;
//   tree: NavigationTree;
//   children?: React.ReactNode;

//     // NEW
//   runtimeStore?: NavigationRuntimeStore;
//   runtimeAcknowledgement?: NavigationRuntimeAcknowledgement;
// }


// const NavigationContext =
//   createContext<NavigationEngine | null>(null);


  
// export const NavigationProvider:
//   React.FC<NavigationProviderProps> = ({
//     engine,
//     tree,
//     children,
//     runtimeStore,
//     runtimeAcknowledgement
//   }) => {

//   const [
//     initialized,
//     setInitialized,
//   ] = useState(false);


//   const previousInputs = useRef({
//   engine,
//   tree,
// });
//   const [
//     initializationError,
//     setInitializationError,
//   ] = useState<unknown>(null);


//   useEffect(() => {

//       console.log('[NAV LIFECYCLE] Initialization effect executed');
//   console.log(
//     '[NAV LIFECYCLE] Engine reference changed:',
//     previousInputs.current.engine !== engine,
//   );
//   console.log(
//     '[NAV LIFECYCLE] Tree reference changed:',
//     previousInputs.current.tree !== tree,
//   );

//   previousInputs.current = { engine, tree };

//     let mounted = true;


//     const initialize = async () => {

//       try {

//         console.log(
//           '[NavigationProvider] Initializing navigation engine',
//         );


//         await engine.initialize(tree);


//         if (!mounted) {
//           return;
//         }


//         console.log(
//           '[NavigationProvider] Navigation engine initialized',
//         );


//         setInitialized(true);

//       } catch (error) {

//         console.error(
//           '[NavigationProvider] Initialization failed',
//           error,
//         );


//         if (mounted) {
//           setInitializationError(error);
//           setInitialized(false);
//         }
//       }
//     };


//     void initialize();


//     return () => {

//       mounted = false;
// console.log('[NAV LIFECYCLE] Initialization effect cleanup');

//       console.log(
//         '[NavigationProvider] Disposing navigation',
//       );

//       // engine.setReady(false);

//       // void engine.dispose();

//     };

//   }, [engine, tree]);


//   if (initializationError) {

//     throw initializationError;
//   }


//   if (!initialized) {

//     console.log(
//       '[NavigationProvider] Waiting for navigation engine initialization...',
//     );

//     return null;
//   }


//   console.log(
//     '[NavigationProvider] Rendering NavigationContainer',
//   );


//   return (
//     <NavigationContext.Provider
//       value={engine}
//     >
//     <TabBarVisibilityProvider>
//       <NavigationContainer
//           ref={navigationRef}
//           initialState={ NavigationStatePersistence.getState() }
//           onReady={() => {

//              const route = navigationRef.getCurrentRoute()?.name;

//             console.log('[NAV Provider File DEBUG] Container READY:', route);
//             console.log( '[NAV Provider File DEBUG] Restored state:', JSON.stringify(NavigationStatePersistence.getState()), );

//           console.log( '[NavigationProvider] NavigationContainer READY', );

//           console.log( '[NavigationProvider] Ref ready:', navigationRef.isReady(), );

//           console.log( '[NavigationProvider] CURRENT ROUTE:', navigationRef.getCurrentRoute()?.name, );

//           engine.setReady(true);

//         }}
//           onStateChange={(state) => {

//                 const route = navigationRef.getCurrentRoute()?.name;

//                 console.log('[NAV Provider File DEBUG] ROUTE CHANGED:', route);
//                 console.log(
//                   '[NAV Provider File DEBUG] STATE:',
//                   JSON.stringify(state),
//                 );

//   console.log(
//     '[NavigationProvider] NAVIGATION STATE CHANGED',
//   );


//   console.log(
//     '[NavigationProvider] CURRENT ROUTE:',
//     navigationRef.getCurrentRoute()?.name,
//   );


//   console.log(
//     '[NavigationProvider] STATE:',
//     JSON.stringify(state),
//   );


//   NavigationStatePersistence.setState(
//     state,
//   );

// }}
//       >

//         <NavigationRenderer
//           tree={tree}
//         />

//         {children}

//       </NavigationContainer>
// </TabBarVisibilityProvider>
//     </NavigationContext.Provider>
//   );
// };


// export function useNavigationEngine():
//   NavigationEngine {

//   const engine =
//     useContext(NavigationContext);


//   if (!engine) {

//     throw new Error(
//       'useNavigationEngine must be used inside NavigationProvider',
//     );
//   }


//   return engine;
// }



import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import {
  NavigationContainer,
} from '@react-navigation/native';

import type {
  NavigationEngine,
} from '../engine/NavigationEngine';

import type {
  NavigationTree,
} from '../models';

import {
  navigationRef,
} from '../services/NavigationRef';

import {
  NavigationRenderer,
} from './NavigationRenderer';
import { NavigationEngineContext } from './NavigationEngineContext';

import type {
  NavigationStatePersistence,
} from '../services/NavigationStatePersistence';

import {
  NavigationRuntimeStore,
  NavigationRuntimeAcknowledgement,
} from '../runtime';

import {
  TabBarVisibilityProvider,
} from '../../../shared/hooks/context/TabBarVisibilityContext';

import {
  buildLinkingConfig,
} from '../linking';

import {
  isNavigationStateCompatibleWithTree,
} from '../state/NavigationStateTreeCompatibility';

export interface NavigationProviderProps {
  engine: NavigationEngine;
  tree: NavigationTree;
  runtimeStore?: NavigationRuntimeStore;
  runtimeAcknowledgement?: NavigationRuntimeAcknowledgement;
  statePersistence: NavigationStatePersistence;
  children?: React.ReactNode;
}

const emptySubscribe = (_listener: () => void) => {
  return () => {};
};

const getEmptySnapshot = () => undefined;

export const NavigationProvider: React.FC<
  NavigationProviderProps
> = ({
  engine,
  tree,
  runtimeStore,
  runtimeAcknowledgement,
  statePersistence,
  children,
}) => {
  const [initialized, setInitialized] = useState(false);

  const [initializationError, setInitializationError] =
    useState<unknown>(null);

  // Capture the initial tree.
  // Subsequent tree changes must go through updateTree().
  const initialTreeRef = useRef(tree);

  // Avoid duplicate initialization during React StrictMode
  // effect setup/cleanup cycles.
  const initializationRef = useRef<{
    engine: NavigationEngine;
    statePersistence: NavigationStatePersistence;
    promise: Promise<void>;
  } | null>(null);

  // Subscribe to runtime configuration changes.
  const subscribe = useCallback(
    (listener: () => void) => {
      return runtimeStore
        ? runtimeStore.subscribe(listener)
        : emptySubscribe(listener);
    },
    [runtimeStore],
  );

  const getSnapshot = useCallback(() => {
    return runtimeStore
      ? runtimeStore.getSnapshot()
      : undefined;
  }, [runtimeStore]);

  const runtimeSnapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getEmptySnapshot,
  );

  // The runtime tree takes priority after initialization.
  const activeTree =
    runtimeSnapshot?.tree ?? initialTreeRef.current;

  const linking = useMemo(
    () => buildLinkingConfig(activeTree),
    [activeTree],
  );

  // Initialize the engine only once for this engine instance.
  useEffect(() => {
    let mounted = true;

    const initialize = async (): Promise<void> => {
      try {
        console.log(
          '[NavigationProvider] Initializing navigation engine',
        );

        if (
          !initializationRef.current ||
          initializationRef.current.engine !== engine ||
          initializationRef.current.statePersistence !== statePersistence
        ) {
          const promise = (async () => {
            // Load the saved route tree before mounting the container.
            await statePersistence.restore((state) =>
              isNavigationStateCompatibleWithTree(
                state,
                initialTreeRef.current,
              ),
            );
            await engine.initialize(initialTreeRef.current);

            if (
              runtimeStore &&
              !runtimeStore.isInitialized()
            ) {
              runtimeStore.initialize(
                initialTreeRef.current,
                1,
              );
            }
          })();

          initializationRef.current = {
            engine,
            statePersistence,
            promise,
          };
        }

        await initializationRef.current.promise;

        if (!mounted) {
          return;
        }

        console.log(
          '[NavigationProvider] Navigation engine initialized',
        );

        setInitializationError(null);
        setInitialized(true);
      } catch (error) {
        if (
          initializationRef.current?.engine === engine &&
          initializationRef.current.statePersistence === statePersistence
        ) {
          initializationRef.current = null;
        }

        console.error(
          '[NavigationProvider] Initialization failed',
          error,
        );

        if (mounted) {
          setInitializationError(error);
          setInitialized(false);
        }
      }
    };

    void initialize();

    return () => {
      mounted = false;
      engine.setReady(false);

      console.log(
        '[NavigationProvider] Initialization effect cleanup',
      );

      // Do not dispose the engine here.
      // The engine may be shared by other consumers.
    };
  }, [engine, runtimeStore, statePersistence]);

  // Acknowledge only after React has committed the
  // corresponding runtime tree.
  useLayoutEffect(() => {
    if (
      !runtimeSnapshot?.transactionId ||
      !runtimeAcknowledgement
    ) {
      return;
    }

    runtimeAcknowledgement.acknowledge({
      transactionId: runtimeSnapshot.transactionId,
      configurationVersion:
        runtimeSnapshot.configurationVersion,
    });

    console.log(
      '[NavigationProvider] Runtime render acknowledged:',
      runtimeSnapshot.configurationVersion,
    );
  }, [runtimeSnapshot, runtimeAcknowledgement]);

  if (initializationError) {
    throw initializationError;
  }

  if (!initialized) {
    console.log(
      '[NavigationProvider] Waiting for navigation initialization...',
    );

    return null;
  }

  console.log(
    '[NavigationProvider] Rendering NavigationContainer',
  );

  return (
    <NavigationEngineContext.Provider value={engine}>
      <TabBarVisibilityProvider>
        <NavigationContainer
          ref={navigationRef}
          linking={linking}
          initialState={statePersistence.getState()}
          onReady={() => {
            const route =
              navigationRef.getCurrentRoute()?.name;

            console.log(
              '[NavigationProvider] NavigationContainer READY',
            );

            console.log(
              '[NavigationProvider] Current route:',
              route,
            );

            console.log(
              '[NavigationProvider] Ref ready:',
              navigationRef.isReady(),
            );

            engine.setReady(true);
          }}
          onStateChange={(state) => {
            const route =
              navigationRef.getCurrentRoute()?.name;

            console.log(
              '[NavigationProvider] NAVIGATION STATE CHANGED',
            );

            console.log(
              '[NavigationProvider] CURRENT ROUTE:',
              route,
            );

            void statePersistence.setState(state);
          }}
        >
          <NavigationRenderer tree={activeTree} />

          {children}
        </NavigationContainer>
      </TabBarVisibilityProvider>
    </NavigationEngineContext.Provider>
  );
};

export { useNavigationEngine } from './NavigationEngineContext';
