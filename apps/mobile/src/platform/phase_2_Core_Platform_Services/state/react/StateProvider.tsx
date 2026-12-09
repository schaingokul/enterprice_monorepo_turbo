import React, {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';

import {
  StateEngine,
} from '../contracts/StateEngine';

import {
  StateDependencyKey,
} from '../di/StateDependencyKey';

import {
  platform,
} from '../../../Platform';

interface StateProviderProps {
  readonly children: ReactNode;
}

export const StateEngineContext =
  createContext<StateEngine | null>(null);

export const StateProvider: React.FC<StateProviderProps> = ({
  children,
}) => {

  const stateEngine = useMemo(() => {

    const engine =
      platform.dependencyContainer.resolve(
        StateDependencyKey.StateEngine,
      );

    if (!engine) {
      throw new Error(
        '[StateProvider] StateEngine is not registered.',
      );
    }

    if (!engine.isInitialized()) {
      throw new Error(
        '[StateProvider] StateEngine is not initialized. ' +
        'Initialize Platform before mounting StateProvider.',
      );
    }

    return engine;

  }, []);

  return (
    <StateEngineContext.Provider value={stateEngine}>
      {children}
    </StateEngineContext.Provider>
  );
};

/**
 * Access StateEngine from React components.
 */
export function useStateEngine(): StateEngine {

  const engine = useContext(StateEngineContext);

  if (!engine) {
    throw new Error(
      '[useStateEngine] StateEngine is unavailable. ' +
      'Wrap your component with StateProvider.',
    );
  }

  return engine;
}