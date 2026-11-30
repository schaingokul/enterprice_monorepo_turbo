import type {
  NavigationContext,
} from '../../../platform/phase_2_Core_Platform_Services/navigation';

import type {
  NavigationRule,NavigationRuleResult,
} from '../../../platform/phase_2_Core_Platform_Services/navigation/rules';


export class NavigationRuleExecutor {

  async execute(
    rules: readonly NavigationRule[],
    context: NavigationContext,
  ): Promise<NavigationRuleResult> {

    for (const rule of rules) {

      const result = await rule.evaluate(context);

      if (!result.allowed) {

        return {
          ...result,

          metadata: {
            ...result.metadata,

            failedRule: rule.name,
          },
        };
      }
    }

    return {
      allowed: true,
    };
  }
}