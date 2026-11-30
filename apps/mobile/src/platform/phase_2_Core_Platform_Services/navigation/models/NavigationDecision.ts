
/**
 * Reasons why a navigation request may be rejected.
 */

export type NavigationDecisionReason =
  | 'AUTH_REQUIRED'
  | 'SESSION_EXPIRED'
  | 'PERMISSION_DENIED'
  | 'ROLE_DENIED'
  | 'TENANT_REQUIRED'
  | 'ROUTE_DISABLED'
  | 'NAVIGATION_BLOCKED'
  | 'GUARD_REJECTED'
  | 'RULE_REJECTED';

  /**
 * Result of a navigation authorization decision.
 *
 * A navigation request can either be allowed or rejected.
 */

export type NavigationDecision =
  | {
      allowed: true;
    }
  | {
      allowed: false;

      reason: NavigationDecisionReason;

      /**
       * Name of the guard or rule
       * that rejected navigation.
       */
      failedRule?: string;

      /**
       * Optional route to redirect the user.
       */
      redirectTo?: string;

      /**
       * Optional additional information.
       */
      metadata?: Record<string, unknown>;
    };