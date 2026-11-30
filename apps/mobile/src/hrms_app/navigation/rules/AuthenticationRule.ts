import type {
  NavigationContext,
} from '../../../platform/phase_2_Core_Platform_Services/navigation/models';

import type {
  NavigationRule,
  NavigationRuleResult,
} from '../../../platform/phase_2_Core_Platform_Services/navigation/rules';

export class AuthenticationRule
  implements NavigationRule {

  readonly name = 'AuthenticationRule';

  async evaluate(
    context: NavigationContext,
  ): Promise<NavigationRuleResult> {

    if (context.security.authenticated) {
      return {
        allowed: true,
      };
    }

    return {
      allowed: false,
        reason: 'AUTH_REQUIRED',
    };
  }
}
