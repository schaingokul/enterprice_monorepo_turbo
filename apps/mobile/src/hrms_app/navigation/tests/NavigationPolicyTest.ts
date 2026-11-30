import {
  DefaultNavigationPolicy,
} from '../../../platform/phase_2_Core_Platform_Services/navigation/policies';

import {
  NavigationContext,
} from '../../../platform/phase_2_Core_Platform_Services/navigation';

const policy = new DefaultNavigationPolicy();

export async function runTests() {

  console.log(
    '\n========== Navigation Policy Tests ==========\n',
  );

  // ------------------------------------------
  // TEST 1: No policy
  // ------------------------------------------

  const publicContext: NavigationContext = {
    request: {
      action: 'navigate',
      routeName: 'Home',
    },

    security: {
      authenticated: false,
    },
  };

  const publicResult = await policy.evaluate(
    publicContext,
    undefined,
  );

  console.log('TEST 1: No Policy');
  console.log(
  'TEST 1: No Policy',
  JSON.stringify(publicResult, null, 2),
);

  // ------------------------------------------
  // TEST 2: Enabled route
  // ------------------------------------------

  const enabledResult = await policy.evaluate(
    publicContext,
    {
      enabled: true,
    },
  );

  console.log('TEST 2: Enabled Route');
  console.log(
  'TEST 2: Enabled Route',
  JSON.stringify(enabledResult, null, 2),
);

  // ------------------------------------------
  // TEST 3: Disabled route
  // ------------------------------------------

  const disabledResult = await policy.evaluate(
    publicContext,
    {
      enabled: false,
    },
  );

  console.log('TEST 3: Disabled Route');
  console.log(
  'TEST 3: Disabled Route',
  JSON.stringify(disabledResult, null, 2),
);

  // ------------------------------------------
  // TEST 4: Authentication requirement
  // ------------------------------------------

  const authContext: NavigationContext = {
    request: {
      action: 'navigate',
      routeName: 'Dashboard',
    },

    security: {
      authenticated: true,
      subject: 'user-001',
    },
  };

  const authResult = await policy.evaluate(
    authContext,
    {
      requiresAuthentication: true,
    },
  );

  console.log('TEST 4: Authentication Requirement');
  console.log(
  'TEST 4: Authentication Requirement',
  JSON.stringify(authResult, null, 2),
);

  console.log(
    '\n========== Tests Completed ==========\n',
  );
}

runTests();