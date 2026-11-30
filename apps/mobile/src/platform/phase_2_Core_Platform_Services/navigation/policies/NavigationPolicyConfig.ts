export interface NavigationPolicyConfig {
  /**
   * User must be authenticated.
   */
  requiresAuthentication?: boolean;

  /**
   * All listed permissions are required.
   */
  permissions?: readonly string[];

  /**
   * All listed roles are required.
   */
  roles?: readonly string[];

  /**
   * Whether the route is enabled.
   */
  enabled?: boolean;

  /**
   * Application-specific metadata.
   *
   * Navigation Engine does not interpret this.
   */
  metadata?: Record<string, unknown>;
}