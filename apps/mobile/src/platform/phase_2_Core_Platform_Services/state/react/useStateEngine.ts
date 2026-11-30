/**
 * useStateEngine
 *
 * React hook for accessing the State Engine.
 *
 * This hook does not know about:
 * - Redux
 * - Redux Saga
 * - React Context state implementation
 *
 * It only provides access to the framework-independent
 * StateEngine exposed by StateProvider.
 */

import {
  useContext,
} from 'react';

import {
  StateEngineContext,
} from './StateProvider';

import {
  StateEngine,
} from '../contracts/StateEngine';

export function useStateEngine(): StateEngine {
  const engine =
    useContext(
      StateEngineContext,
    );

  if (!engine) {
    throw new Error(
      '[useStateEngine] StateEngine is not available. ' +
        'Make sure the component is wrapped with StateProvider.',
    );
  }

  return engine;
}