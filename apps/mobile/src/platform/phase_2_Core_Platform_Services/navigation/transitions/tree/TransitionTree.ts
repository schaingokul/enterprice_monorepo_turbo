import type {NavigatorType} from '../../models/Navigator';

import type {
  ScreenTransitionConfig,
} from '../TransitionConfig';

/**
 * Root transition configuration tree.
 *
 * Each application can define its own transition tree.
 */
export interface TransitionTree {
  name: string;

  /**
   * Enables or disables transitions for the entire tree.
   */
  enabled?: boolean;

  /**
   * Default transition configuration for all screens
   * in this tree.
   */
  default?: ScreenTransitionConfig;

  /**
   * Navigator configuration hierarchy.
   */
  navigators: TransitionNavigatorNode[];
}

/**
 * Navigator-level transition configuration.
 */
export interface TransitionNavigatorNode {
  name: string;

  type: NavigatorType;

  /**
   * Enables or disables transitions for this navigator.
   */
  enabled?: boolean;

  /**
   * Default configuration for screens inside this navigator.
   */
  default?: ScreenTransitionConfig;

  /**
   * Screens directly belonging to this navigator.
   */
  screens?: TransitionScreenNode[];

  /**
   * Nested navigators.
   */
  navigators?: TransitionNavigatorNode[];
}

/**
 * Screen-level transition configuration.
 */
export interface TransitionScreenNode {
  name: string;

  /**
   * Enables or disables transitions for this screen.
   */
  enabled?: boolean;

  /**
   * Screen-specific animation configuration.
   */
  transition?: ScreenTransitionConfig;
}