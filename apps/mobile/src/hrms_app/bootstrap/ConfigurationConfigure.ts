import {
  DependencyContainer,
} from '../../platform/phase_1_Core_Foundation/dependency/DependencyContainer';

import {
  ConfigurationDependencyKey,
} from '../../platform/phase_1_Core_Foundation/configuration/di/ConfigurationDependencyKey';

import {
  TenantConfiguration,
} from './TenantConfiguration';
import { ModalConfiguration } from './ModalConfiguration';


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

   configurationEngine.set(
    'modal',
    ModalConfiguration,
  );

  console.log(
    '[ConfigurationConfigure] Application configuration registered',
  );

  console.log(
    '[ConfigurationConfigure] Tenant status:',
    TenantConfiguration.defaultTenant?.status,
  );

   console.log(
    '[ConfigurationConfigure] Modal status:',
    ModalConfiguration.defaults,
  );
}