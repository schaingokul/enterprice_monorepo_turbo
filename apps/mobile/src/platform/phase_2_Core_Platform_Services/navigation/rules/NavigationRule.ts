import type {
  NavigationContext,
} from '../models';

import type {
  NavigationRuleResult,
} from './NavigationRuleResult';
import type { NavigationPolicyConfig } from '../policies/NavigationPolicyConfig';

export interface NavigationRule {
  readonly name: string;

  evaluate(
    context: NavigationContext,
    config?: NavigationPolicyConfig,
  ): Promise<NavigationRuleResult>;
}
