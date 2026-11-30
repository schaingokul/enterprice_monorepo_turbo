import type { NavigationSecurityProvider, } from '../../../platform/phase_2_Core_Platform_Services/navigation/security';
import type { NavigationSecurityContext } from '../../../platform/phase_2_Core_Platform_Services/navigation/models/NavigationContext';
import type { NavigationSecurityContextProvider } from '../../../platform/phase_2_Core_Platform_Services/navigation/security/NavigationSecurityContextProvider';

export class AppNavigationSecurityProvider
  implements NavigationSecurityProvider, NavigationSecurityContextProvider {

  // Fail closed until the application authentication flow updates this provider.
  private authenticated = false;

  private permissions: string[] = [];

  private roles: string[] = [];

  async isAuthenticated(): Promise<boolean> {
    return this.authenticated;
  }

  async hasPermission(
    permission: string,
  ): Promise<boolean> {
    return this.permissions.includes(permission);
  }

  async hasRole(
    role: string,
  ): Promise<boolean> {
    return this.roles.includes(role);
  }

  async getSecurityContext(): Promise<NavigationSecurityContext> {
    return Object.freeze({
      authenticated: await this.isAuthenticated(),
      roles: Object.freeze([...this.roles]),
      permissions: Object.freeze([...this.permissions]),
    });
  }

  setAuthenticated(
    value: boolean,
  ): void {
    this.authenticated = value;
  }

  setPermissions(
    permissions: string[],
  ): void {
    this.permissions = [...permissions];
  }

  setRoles(
    roles: string[],
  ): void {
    this.roles = [...roles];
  }
}
