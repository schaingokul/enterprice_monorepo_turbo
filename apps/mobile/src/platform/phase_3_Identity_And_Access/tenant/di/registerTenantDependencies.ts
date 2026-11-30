import {
  DependencyContainer,
} from '../../../phase_1_Core_Foundation/dependency/DependencyContainer';

import {
  EngineRegister,
} from '../../../engineRegister/EngineRegister';

import {
  ConfigurationDependencyKey,
} from '../../../phase_1_Core_Foundation/configuration/di/ConfigurationDependencyKey';

import {
  DefaultTenantEngine,
} from '../engine/DefaultTenantEngine';

import {
  TenantDependencyKey,
} from './TenantDependencyKey';

export function registerTenantDependencies(
  container: DependencyContainer,
  engineRegister: EngineRegister,
): void {

  if (
    container.has(
      TenantDependencyKey.TenantEngine,
    )
  ) {

    console.log(
      '[registerTenantDependencies] TenantEngine already registered',
    );

    return;
  }

  const configurationEngine =
    container.resolve(
      ConfigurationDependencyKey.ConfigurationEngine,
    );

  const tenantEngine =
    new DefaultTenantEngine(
      configurationEngine,
    );

  container.register(
    TenantDependencyKey.TenantEngine,
    tenantEngine,
  );

  engineRegister.register(
    tenantEngine,
  );

  console.log(
    '[registerTenantDependencies] Tenant dependencies registered',
  );
}