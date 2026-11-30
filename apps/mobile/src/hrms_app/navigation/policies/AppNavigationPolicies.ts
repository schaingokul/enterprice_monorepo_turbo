import {
  NavigationPolicyConfig,
} from '../../../platform/phase_2_Core_Platform_Services/navigation/policies';

import {
  AppPermissions,
  AppRoles,
} from '../permissions';

export const AppNavigationPolicies = {

  Splash: {
    enabled: true,
  },

  Welcome: {
    enabled: true,
  },

  ClientLogin: {
    enabled: false,
  },

  memories: {
    enabled: false,

    requiresAuthentication: true,

    permissions: [
      AppPermissions.MEMORIES_READ,
    ],

    roles: [
      AppRoles.ADMIN,
    ],
  },

} satisfies Record<string, NavigationPolicyConfig>;