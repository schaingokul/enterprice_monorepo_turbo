import {
  DependencyContainer,
} from '../../platform/phase_1_Core_Foundation/dependency/DependencyContainer';

import {
  ConfigurationDependencyKey,
} from '../../platform/phase_1_Core_Foundation/configuration/di/ConfigurationDependencyKey';

import {
  TenantConfiguration,
} from './TenantConfiguration';


export function ConfigurationConfigure(
  container: DependencyContainer,
): void {

  const configurationEngine =
    container.resolve(
      ConfigurationDependencyKey.ConfigurationEngine,
    );

  configurationEngine.set(
    'tenant',
    TenantConfiguration,
  );

  console.log(
    '[ConfigurationConfigure] Tenant configuration registered',
  );

  console.log(
    '[ConfigurationConfigure] Tenant status:',
    TenantConfiguration.defaultTenant?.status,
  );
}