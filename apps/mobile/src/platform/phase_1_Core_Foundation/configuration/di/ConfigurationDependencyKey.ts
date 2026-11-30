import {
  DependencyKey,
} from '../../dependency/DependencyKey';

import {
  ConfigurationEngine,
} from '../engine/ConfigurationEngine';

export const ConfigurationDependencyKey = {

  ConfigurationEngine:
    Symbol(
      'Configuration.ConfigurationEngine',
    ) as DependencyKey<ConfigurationEngine>,

} as const;