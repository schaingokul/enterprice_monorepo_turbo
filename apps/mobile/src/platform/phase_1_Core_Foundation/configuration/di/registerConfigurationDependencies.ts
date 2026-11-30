import {
  DependencyContainer,
} from '../../dependency/DependencyContainer';

import {
  EngineRegister,
} from '../../../engineRegister/EngineRegister';

import {
  ConfigurationEngine,
} from '../engine/ConfigurationEngine';

import {
  ConfigurationDependencyKey,
} from './ConfigurationDependencyKey';

export function registerConfigurationDependencies(
  container: DependencyContainer,
  engineRegister: EngineRegister,
  configurationEngine: ConfigurationEngine,
): void {

  if (
    container.has(
      ConfigurationDependencyKey.ConfigurationEngine,
    )
  ) {

    console.log(
      '[ConfigurationDI] ConfigurationEngine already registered',
    );

    return;
  }

  container.register(
    ConfigurationDependencyKey.ConfigurationEngine,
    configurationEngine,
  );

  engineRegister.register(
    configurationEngine,
  );

  console.log(
    '[ConfigurationDI] ConfigurationEngine registered',
  );
}