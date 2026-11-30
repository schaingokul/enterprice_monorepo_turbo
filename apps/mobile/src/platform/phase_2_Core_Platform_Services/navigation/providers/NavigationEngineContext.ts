import { createContext, useContext } from 'react';

import type { NavigationEngine } from '../engine/NavigationEngine';

export const NavigationEngineContext =
  createContext<NavigationEngine | null>(null);

export function useNavigationEngine(): NavigationEngine {
  const engine = useContext(NavigationEngineContext);

  if (!engine) {
    throw new Error(
      'useNavigationEngine must be used inside NavigationProvider',
    );
  }

  return engine;
}
