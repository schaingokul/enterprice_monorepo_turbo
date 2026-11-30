import type { NavigationTree } from '../models';
import type { ScreenNode } from '../models/NavigationNode';
import type { Navigator } from '../models/Navigator';

/**
 * Main navigation configuration for an application.
 *
 * Defines the navigation tree and optional screen
 * and navigator registrations.
 */

export interface NavigationConfig {
  tree: NavigationTree;

  screens?: ScreenNode[];

  navigators?: Navigator[];
}