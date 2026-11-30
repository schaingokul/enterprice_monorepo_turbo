import type { ComponentType } from 'react';

import type { NavigationGuard } from '../guards';
import type { NavigationPolicyConfig } from '../policies';

import type { Navigator } from './Navigator';
  /**
 * Imported as a type-only dependency to avoid runtime coupling.
 */
import type { ScreenTransitionConfig } from '../transitions/TransitionConfig';
import type { NavigationTabBarConfig } from './NavigationTabBarConfig';

/**
 * Navigation header configuration.
 */

export interface NavigationHeaderConfig {
  visible?: boolean;

  component?: ComponentType<any>;
}

/** Framework-neutral options for a modal screen. */
export interface ModalNavigationConfig {
  readonly presentation?:
    | 'modal'
    | 'transparentModal'
    | 'containedModal'
    | 'containedTransparentModal'
    | 'fullScreenModal'
    | 'formSheet'
    | 'pageSheet';
  readonly animation?:
    | 'default'
    | 'fade'
    | 'fade_from_bottom'
    | 'flip'
    | 'none'
    | 'simple_push'
    | 'slide_from_bottom'
    | 'slide_from_right'
    | 'slide_from_left'
    | 'ios_from_right'
    | 'ios_from_left';
  readonly gestureEnabled?: boolean;
}

/**
 * Navigation options shared by screens and navigator references.
 */

export interface NavigationOptions {
  header?: NavigationHeaderConfig;

  title?: string;

  tabBar?: NavigationTabBarConfig;

  modal?: ModalNavigationConfig;
}

/**
 * Access protection shared by navigation nodes.
 */

export interface NavigationProtectedNode {
  readonly guards?: NavigationGuard[];

  readonly policy?: NavigationPolicyConfig;
}

/**
 * Screen definition.
 *
 * A screen is a terminal navigation node.
 */

export interface ScreenNode< TProps = Record<string, unknown> > extends NavigationProtectedNode {

  type: 'screen';

  name: string;

  component: ComponentType<TProps>;

  // options?: {
  //   headerShown?: boolean;
  //   header?: () => React.ReactNode;
  //   title?: string;
  // };
  options?: NavigationOptions;

  path?: string;

    /**
   * Legacy nested tab definitions.
   * Retain until TabBuilder migration is complete.
   */
  subTabs?: ScreenNode[];
    /**
   * Screen-specific transition override.
   */
  transition?: ScreenTransitionConfig;
}

export interface NavigatorNode extends NavigationProtectedNode {

  type: 'navigator';

  navigator: Navigator;

  // options?: {
  //   headerShown?: boolean;
  //   title?: string;
  // };

  options?: NavigationOptions;
}

export type NavigationNode =
  | ScreenNode
  | NavigatorNode;

