import {
  NavigationContext,
} from '../../../platform/phase_2_Core_Platform_Services/navigation/models';

import {
  NavigationRule,
  NavigationRuleResult,
} from '../../../platform/phase_2_Core_Platform_Services/navigation/rules';

export class RoleRule
  implements NavigationRule {

  readonly name = 'RoleRule';

  constructor(
    private readonly role: string,
  ) {}

  async evaluate(
    context: NavigationContext,
  ): Promise<NavigationRuleResult> {

    const roles =
      context.security.roles ?? [];

    if (roles.includes(this.role)) {
      return {
        allowed: true,
      };
    }

    return {
      allowed: false,

      reason: 'ROLE_DENIED',

      metadata: {
        role: this.role,
      },
    };
  }
}