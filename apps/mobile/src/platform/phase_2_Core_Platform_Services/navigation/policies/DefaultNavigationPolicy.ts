import type {
  NavigationContext,
  NavigationDecision,
} from '../models';

import type {
  NavigationPolicy,
  NavigationPolicyConfig,
} from './';

import type { NavigationRule } from '../rules/NavigationRule';
import { RouteEnabledRule } from '../rules/RouteEnabledRule';
import { AuthenticationRule } from '../rules/AuthenticationRule';
import { RoleRule } from '../rules/RoleRule';
import { PermissionRule } from '../rules/PermissionRule';

export class DefaultNavigationPolicy
  implements NavigationPolicy
{
  readonly name = 'DefaultNavigationPolicy';

  constructor(
    private readonly rules: readonly NavigationRule[] = [
      new RouteEnabledRule(),
      new AuthenticationRule(),
      new RoleRule(),
      new PermissionRule(),
    ],
  ) {}

  async evaluate(
    context: NavigationContext,
    config?: NavigationPolicyConfig,
  ): Promise<NavigationDecision> {

    if (!config) return { allowed: true };

    for (const rule of this.rules) {
      const result = await rule.evaluate(context, config);
      if (!result.allowed) {
        return {
          allowed: false,
          reason: result.reason ?? 'RULE_REJECTED',
          failedRule: result.failedRule ?? rule.name,
          metadata: result.metadata,
        };
      }
    }

    return {
      allowed: true,
    };
  }
}
