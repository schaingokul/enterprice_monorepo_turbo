import {
  DependencyContainer,
} from '../../platform/phase_1_Core_Foundation/dependency/DependencyContainer';
import { StateConfigBuilder } from '../../platform/phase_2_Core_Platform_Services/state/builder/StateConfigBuilder';


import {
  registerStateDependencies,
} from '../../platform/phase_2_Core_Platform_Services/state/di/registerStateDependencies';

const stateConfigMeta =
  new StateConfigBuilder()
    .addProvider({
      name: 'redux',
      version: '5.0.0',
      enabled: true,
    })
    .build();

export function StateConfigure(
  container: DependencyContainer,
): void {

  registerStateDependencies(
    container,
    stateConfigMeta,
  );
}