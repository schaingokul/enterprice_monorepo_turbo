import type {
  NavigationContext,
  NavigationDecision,
} from '../models';

import type {
  NavigationPolicyConfig,
} from './NavigationPolicyConfig';

export interface NavigationPolicy {
  readonly name: string;

  evaluate(
    context: NavigationContext,
    config?: NavigationPolicyConfig,
  ): Promise<NavigationDecision>;
}