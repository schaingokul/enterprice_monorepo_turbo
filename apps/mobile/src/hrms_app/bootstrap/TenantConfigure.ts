import {
  DependencyContainer,
} from '../../platform/phase_1_Core_Foundation/dependency/DependencyContainer';

import {
  EngineRegister,
} from '../../platform/engineRegister/EngineRegister';

import {
  registerTenantDependencies,
} from '../../platform/phase_3_Identity_And_Access/tenant/di/registerTenantDependencies';


export function TenantConfigure(
  container: DependencyContainer,
  engineRegister: EngineRegister,
): void {

  registerTenantDependencies(
    container,
    engineRegister,
  );

  console.log(
    '[TenantConfigure] Tenant engine registered',
  );
}