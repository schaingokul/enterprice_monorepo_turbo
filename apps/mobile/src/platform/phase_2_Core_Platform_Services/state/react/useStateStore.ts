/**
 * useStateStore
 *
 * React hook for accessing a specific state store
 * through the State Engine.
 *
 * Example:
 *
 * const {
 *   state,
 *   dispatch,
 * } = useStateStore<UserState>('user');
 */

import {
  useCallback,
  useEffect,
  useState,
} from 'react';

import {
  useStateEngine,
} from './useStateEngine';

import {
  StateStore,
} from '../contracts/StateStore';

export interface UseStateStoreResult<
  TState = unknown,
> {
  readonly state: TState;

  readonly store: StateStore<TState>;

  readonly dispatch: <
    TPayload = unknown,
  >(
    action: string,
    payload?: TPayload,
  ) => void;
}

export function useStateStore<
  TState = unknown,
>(
  stateName: string,
): UseStateStoreResult<TState> {
  const engine =
    useStateEngine();

  const store =
    engine.getStore<TState>(
      stateName,
    );

  const [state, setState] =
    useState<TState>(() =>
      store.getState(),
    );

  useEffect(() => {
    const unsubscribe =
      store.subscribe(
        nextState => {
          setState(nextState);
        },
      );

    return unsubscribe;
  }, [store]);

  const dispatch =
    useCallback(
      <
        TPayload = unknown,
      >(
        action: string,
        payload?: TPayload,
      ): void => {
        engine.dispatch(
          stateName,
          action,
          payload,
        );
      },
      [
        engine,
        stateName,
      ],
    );

  return {
    state,
    store,
    dispatch,
  };
}