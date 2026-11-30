import type { NavigationRule } from './NavigationRule';
import type { NavigationContext } from '../models';
import type { NavigationPolicyConfig } from '../policies/NavigationPolicyConfig';
import type { NavigationRuleResult } from './NavigationRuleResult';

export class AuthenticationRule implements NavigationRule {
  readonly name = 'AuthenticationRule';

  async evaluate(
    context: NavigationContext,
    config?: NavigationPolicyConfig,
  ): Promise<NavigationRuleResult> {
    if (
      (config ?? context.node?.policy)?.requiresAuthentication === true &&
      !context.security.authenticated
    ) {
      return {
        allowed: false,
        reason: 'AUTH_REQUIRED',
        failedRule: this.name,
      };
    }

    return { allowed: true };
  }
}
