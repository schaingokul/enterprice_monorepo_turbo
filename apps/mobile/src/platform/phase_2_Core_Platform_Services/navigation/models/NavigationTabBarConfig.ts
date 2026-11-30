
/**
 * Tab bar configuration shared by navigation nodes and navigators.
 */

export interface NavigationTabBarConfig {
  /**
   * Show or hide TabBar for this navigator/screen.
   */
  readonly visible?: boolean;

  /**
   * TabBar position.
   */
  readonly position?: 'top' | 'bottom';

  /**
   * TabBar layout mode.
   */
  readonly mode?: 'fixed' | 'floating';

  /**
   * Whether TabBar overlays screen content.
   */
}