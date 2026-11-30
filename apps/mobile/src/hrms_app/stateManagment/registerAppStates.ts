import {
  StateEngine,
} from '../../platform/phase_2_Core_Platform_Services/state/contracts/StateEngine';

import {
  userState,
} from './user/userState';

export function registerAppStates(
  stateEngine: StateEngine,
): void {
  stateEngine.registerStates([
    userState,
  ]);
}