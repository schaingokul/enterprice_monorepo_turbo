
// storage/providerRuntimeDependencies.ts
import { ProviderRuntimeDependencyResolver } from './ProviderRuntimeDependencyResolver';
import { DatabaseInitializer } from '../storageBootstrap/DatabaseInitializer';

export const providerRuntimeDependencyResolver:
  ProviderRuntimeDependencyResolver = {
    resolve(providerName, providerType) {
      if (
        providerName === 'hrms-sqlite' &&
        providerType === 'sqlite'
      ) {
        return {
          connection: DatabaseInitializer.getConnection(),
        };
      }

      return {};
    },
  };