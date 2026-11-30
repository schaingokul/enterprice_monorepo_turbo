import {
  platform,
} from '../../platform/Platform';

import {
  StateDependencyKey,
} from '../../platform/phase_2_Core_Platform_Services/state/di/StateDependencyKey';

import {
  userState,
} from './user/userState';

export async function testUserState(): Promise<void> {
  const stateEngine =
    platform.dependencyContainer.resolve(
      StateDependencyKey.StateEngine,
    );

  console.log(
    '[StateTest] Before initialize:',
    stateEngine.isInitialized(),
  );

  await stateEngine.initialize();

  console.log(
    '[StateTest] After initialize:',
    stateEngine.isInitialized(),
  );

  stateEngine.registerState(userState);

  console.log(
    '[StateTest] User registered:',
    stateEngine.hasState('user'),
  );

  console.log(
    '[StateTest] Initial state:',
    stateEngine.getState('user'),
  );

  stateEngine.dispatch(
    'user',
    'setUser',
    {
      id: 101,
      name: 'Gokul',
      email: 'gokul@example.com',
      isLoggedIn: true,
    },
  );

  console.log(
    '[StateTest] Updated state:',
    stateEngine.getState('user'),
  );

  stateEngine.dispatch(
    'user',
    'logout',
  );

  console.log(
    '[StateTest] After logout:',
    stateEngine.getState('user'),
  );
}