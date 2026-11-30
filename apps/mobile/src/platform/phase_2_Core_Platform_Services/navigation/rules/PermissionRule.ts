import type { NavigationRule } from './NavigationRule';
import type { NavigationContext } from '../models';
import type { NavigationPolicyConfig } from '../policies/NavigationPolicyConfig';
import type { NavigationRuleResult } from './NavigationRuleResult';

export class PermissionRule implements NavigationRule {
  readonly name = 'PermissionRule';

  async evaluate(
    context: NavigationContext,
    config?: NavigationPolicyConfig,
  ): Promise<NavigationRuleResult> {
    const permission = (config ?? context.node?.policy)?.permissions?.find(
      requiredPermission =>
        !context.security.permissions?.includes(requiredPermission),
    );

    return permission
      ? {
          allowed: false,
          reason: 'PERMISSION_DENIED',
          failedRule: this.name,
          metadata: { permission },
        }
      : { allowed: true };
  }
}
