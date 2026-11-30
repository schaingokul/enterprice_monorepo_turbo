import {
  NavigationContext,
} from '../../../platform/phase_2_Core_Platform_Services/navigation/models';

import {
  NavigationRule,
  NavigationRuleResult,
} from '../../../platform/phase_2_Core_Platform_Services/navigation/rules';

export class PermissionRule
  implements NavigationRule {

  readonly name = 'PermissionRule';

  constructor(
    private readonly permission: string,
  ) {}

  async evaluate(
    context: NavigationContext,
  ): Promise<NavigationRuleResult> {

    const permissions =
      context.security.permissions ?? [];

    if (permissions.includes(this.permission)) {
      return {
        allowed: true,
      };
    }

    return {
      allowed: false,

      reason: 'PERMISSION_DENIED',

      metadata: {
        permission: this.permission,
      },
    };
  }
}