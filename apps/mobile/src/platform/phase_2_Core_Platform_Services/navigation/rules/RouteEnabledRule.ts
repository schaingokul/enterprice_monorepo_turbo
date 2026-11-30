import type { NavigationRule } from './NavigationRule';
import type { NavigationContext } from '../models';
import type { NavigationPolicyConfig } from '../policies/NavigationPolicyConfig';
import type { NavigationRuleResult } from './NavigationRuleResult';

export class RouteEnabledRule implements NavigationRule {
  readonly name = 'RouteEnabledRule';

  async evaluate(
    context: NavigationContext,
    config?: NavigationPolicyConfig,
  ): Promise<NavigationRuleResult> {
    if ((config ?? context.node?.policy)?.enabled === false) {
      return {
        allowed: false,
        reason: 'ROUTE_DISABLED',
        failedRule: this.name,
      };
    }

    return { allowed: true };
  }
}
