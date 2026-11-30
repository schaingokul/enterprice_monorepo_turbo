import {
  PermissionProvider,
} from './PermissionProvider';

export interface NavigationSecurityProvider
  extends PermissionProvider {

  /**
   * Returns whether the current user
   * is authenticated.
   */
  isAuthenticated(): Promise<boolean>;

  /**
   * Returns whether the current user
   * has the requested role.
   */
  hasRole(
    role: string,
  ): Promise<boolean>;
}