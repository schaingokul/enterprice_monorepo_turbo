import type { NavigationDecisionReason } from '../models/NavigationDecision';

export interface NavigationRuleResult {
  allowed: boolean;

  reason?: NavigationDecisionReason;

  failedRule?: string;

  metadata?: Record<string, unknown>;
}
