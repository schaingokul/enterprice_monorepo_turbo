
import React, {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';

import { ApiClient } from '../ApiClient';
import { DependencyContainer } from '../../dependency';
import { ApiDependencyKey } from '../di/ApiDependencyKey';
import { platform } from '../../../Platform';


interface ApiContextValue {
  apiClient: ApiClient;
}

const ApiContext = createContext<ApiContextValue | undefined>(
  undefined,
);

interface ApiProviderProps {
  children: ReactNode;
}

export function ApiProvider({
  children,
}: ApiProviderProps) {

      const container = platform.dependencyContainer
      
  const value = useMemo<ApiContextValue>(() => {
    const apiClient = container.resolve(
      ApiDependencyKey.ApiClient,
    );

    return {
      apiClient,
    };
  }, [container]);

  return (
    <ApiContext.Provider value={value}>
      {children}
    </ApiContext.Provider>
  );
}

export function useApi(): ApiContextValue {
  const context = useContext(ApiContext);

  if (!context) {
    throw new Error(
      'useApi must be used inside ApiProvider.',
    );
  }

  return context;
}
