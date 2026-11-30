/**
 * State Provider
 *
 * React integration layer for the State Engine.
 *
 * Responsibilities:
 * - Initialize the State Engine
 * - Dispose the State Engine
 * - Make the engine available to React descendants
 *
 * This component does not directly depend on:
 * - Redux
 * - Redux Saga
 * - React Context state implementation
 *
 * It only exposes the framework-independent StateEngine
 * through React Context.
 */

import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  StateEngine,
} from '../contracts/StateEngine';

export interface StateProviderProps {
  readonly engine: StateEngine;
  readonly children: ReactNode;
}

export const StateEngineContext =
  createContext<StateEngine | null>(null);

export const StateProvider: React.FC<
  StateProviderProps
> = ({
  engine,
  children,
}) => {
  const [initialized, setInitialized] =
    useState(
      engine.isInitialized(),
    );

  useEffect(() => {
    let mounted = true;

    const initialize =
      async (): Promise<void> => {
        try {
          await engine.initialize();

          if (mounted) {
            setInitialized(true);
          }
        } catch (error) {
          if (mounted) {
            setInitialized(false);
          }

          throw error;
        }
      };

    initialize();

    return () => {
      mounted = false;

      void engine.dispose();
    };
  }, [engine]);

  const contextValue =
    useMemo<StateEngine | null>(() => {
      if (!initialized) {
        return null;
      }

      return engine;
    }, [
      engine,
      initialized,
    ]);

  return (
    <StateEngineContext.Provider
      value={contextValue}
    >
      {children}
    </StateEngineContext.Provider>
  );
};

/**
 * Access the State Engine from React components.
 */
export function useStateEngine(): StateEngine {
  const engine =
    useContext(
      StateEngineContext,
    );

  if (!engine) {
    throw new Error(
      '[StateProvider] StateEngine is not available. ' +
        'Make sure the component is wrapped with StateProvider.',
    );
  }

  return engine;
}