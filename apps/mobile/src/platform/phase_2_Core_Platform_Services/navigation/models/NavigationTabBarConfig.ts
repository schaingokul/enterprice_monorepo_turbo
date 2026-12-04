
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

  /** Selects the shared standard bar or the app's injected custom presentation. */
  readonly presentation?: 'standard' | 'custom';

  /**
   * Whether TabBar overlays screen content.
   */
}
