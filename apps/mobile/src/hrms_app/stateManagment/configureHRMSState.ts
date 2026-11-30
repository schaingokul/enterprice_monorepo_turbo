import {
  platform,
} from '../../platform/Platform';

import {
  StateDependencyKey,
} from '../../platform/phase_2_Core_Platform_Services/state/di/StateDependencyKey';

import {
  StateEngine,
} from '../../platform/phase_2_Core_Platform_Services/state/contracts/StateEngine';

import {
  registerAppStates,
} from './registerAppStates';


export interface HRMSStateConfiguration {
  engine: StateEngine;
}


export function configureHRMSState(): HRMSStateConfiguration {
  const engine =
    platform.dependencyContainer.resolve(
      StateDependencyKey.StateEngine,
    );

  registerAppStates(engine);

  return {
    engine,
  };
}