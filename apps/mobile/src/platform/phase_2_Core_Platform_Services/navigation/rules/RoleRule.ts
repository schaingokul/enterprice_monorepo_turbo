import type { NavigationRule } from './NavigationRule';
import type { NavigationContext } from '../models';
import type { NavigationPolicyConfig } from '../policies/NavigationPolicyConfig';
import type { NavigationRuleResult } from './NavigationRuleResult';

export class RoleRule implements NavigationRule {
  readonly name = 'RoleRule';

  async evaluate(
    context: NavigationContext,
    config?: NavigationPolicyConfig,
  ): Promise<NavigationRuleResult> {
    const role = (config ?? context.node?.policy)?.roles?.find(
      requiredRole => !context.security.roles?.includes(requiredRole),
    );

    return role
      ? {
          allowed: false,
          reason: 'ROLE_DENIED',
          failedRule: this.name,
          metadata: { role },
        }
      : { allowed: true };
  }
}
