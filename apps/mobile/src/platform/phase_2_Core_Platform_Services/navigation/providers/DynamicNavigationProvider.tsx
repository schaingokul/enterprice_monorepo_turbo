
import React, {
  createContext,
  useCallback,
  useContext,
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
  NavigationTree,
} from '../models';

import {
  navigationRef,
} from '../services/NavigationRef';

import {
  NavigationRenderer,
} from './NavigationRenderer';

import type {
  NavigationStatePersistence,
} from '../services/NavigationStatePersistence';

import {
  NavigationRuntimeStore,
  NavigationRuntimeAcknowledgement,
} from '../runtime';

import {
  DynamicNavigationEngine,
} from '../services/DynamicNavigationEngine';

import {
  TabBarVisibilityProvider,
} from '../../../shared/hooks/context/TabBarVisibilityContext';

import {
  buildLinkingConfig,
} from '../linking';

import {
  isNavigationStateCompatibleWithTree,
} from '../state/NavigationStateTreeCompatibility';

export interface DynamicNavigationProviderProps {
  engine: DynamicNavigationEngine;
  tree: NavigationTree;
  runtimeStore: NavigationRuntimeStore;
  runtimeAcknowledgement: NavigationRuntimeAcknowledgement;
  statePersistence: NavigationStatePersistence;
  children?: React.ReactNode;
}

const DynamicNavigationContext =
  createContext<DynamicNavigationEngine | null>(null);

const getEmptySnapshot = () => undefined;

export const DynamicNavigationProvider: React.FC<
  DynamicNavigationProviderProps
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

  // Keep the initial tree stable.
  const initialTreeRef = useRef(tree);

  // Subscribe to runtime configuration updates.
  const subscribe = useCallback(
    (listener: () => void) => {
      return runtimeStore.subscribe(listener);
    },
    [runtimeStore],
  );

  const getSnapshot = useCallback(
    () => runtimeStore.getSnapshot(),
    [runtimeStore],
  );

  const runtimeSnapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getEmptySnapshot,
  );

  // Use the runtime tree when available.
  const activeTree =
    runtimeSnapshot?.tree ?? initialTreeRef.current;

  const linking = useMemo(
    () => buildLinkingConfig(activeTree),
    [activeTree],
  );

  // Initialize the dynamic engine.
  useEffect(() => {
    let mounted = true;

    const initialize = async () => {
      try {
        await statePersistence.restore((state) =>
          isNavigationStateCompatibleWithTree(
            state,
            initialTreeRef.current,
          ),
        );

        console.log(
          '[DynamicNavigationProvider] Initializing dynamic navigation',
        );

        await engine.initialize(initialTreeRef.current);

        // Initialize the runtime store after the engine.
        if (!runtimeStore.isInitialized()) {
          runtimeStore.initialize(
            initialTreeRef.current,
            engine.getConfigurationVersion(),
          );
        }

        if (!mounted) {
          return;
        }

        console.log(
          '[DynamicNavigationProvider] Dynamic navigation initialized',
        );

        setInitializationError(null);
        setInitialized(true);
      } catch (error) {
        console.error(
          '[DynamicNavigationProvider] Initialization failed',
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
        '[DynamicNavigationProvider] Initialization effect cleanup',
      );

      // Do not dispose the engine here.
      // Its lifecycle is controlled by the application/DI owner.
    };
  }, [engine, runtimeStore, statePersistence]);

  // Acknowledge the matching React render commit.
  useLayoutEffect(() => {
    if (!runtimeSnapshot?.transactionId) {
      return;
    }

    runtimeAcknowledgement.acknowledge({
      transactionId: runtimeSnapshot.transactionId,
      configurationVersion:
        runtimeSnapshot.configurationVersion,
    });

    console.log(
      '[DynamicNavigationProvider] Runtime render acknowledged:',
      runtimeSnapshot.configurationVersion,
    );
  }, [runtimeSnapshot, runtimeAcknowledgement]);

  if (initializationError) {
    throw initializationError;
  }

  if (!initialized) {
    console.log(
      '[DynamicNavigationProvider] Waiting for initialization...',
    );

    return null;
  }

  return (
    <DynamicNavigationContext.Provider value={engine}>
      <TabBarVisibilityProvider>
        <NavigationContainer
          ref={navigationRef}
          linking={linking}
          initialState={statePersistence.getState()}
          onReady={() => {
            console.log(
              '[DynamicNavigationProvider] NavigationContainer READY',
            );

            console.log(
              '[DynamicNavigationProvider] Current route:',
              navigationRef.getCurrentRoute()?.name,
            );

            engine.setReady(true);
          }}
          onStateChange={(state) => {
            console.log(
              '[DynamicNavigationProvider] Navigation state changed:',
              navigationRef.getCurrentRoute()?.name,
            );

            void statePersistence.setState(state);
          }}
        >
          <NavigationRenderer tree={activeTree} />

          {children}
        </NavigationContainer>
      </TabBarVisibilityProvider>
    </DynamicNavigationContext.Provider>
  );
};

export function useDynamicNavigationEngine(): DynamicNavigationEngine {
  const engine = useContext(DynamicNavigationContext);

  if (!engine) {
    throw new Error(
      'useDynamicNavigationEngine must be used inside DynamicNavigationProvider.',
    );
  }

  return engine;
}
