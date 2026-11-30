export interface PermissionProvider {
  /**
   * Checks whether the current subject
   * has the requested permission.
   */
  hasPermission(permission: string): Promise<boolean>;
}