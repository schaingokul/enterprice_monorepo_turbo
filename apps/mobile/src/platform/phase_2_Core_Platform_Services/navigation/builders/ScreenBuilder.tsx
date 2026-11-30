import type { ComponentType } from 'react';

import type { ScreenNode, NavigationOptions } from '../models';
import { getTransitionScreenComponent } from './TransitionScreenComponent';

/** A framework-ready screen definition shared by navigator builders. */
export interface BuiltScreen {
  readonly name: string;
  readonly component: ComponentType<any>;
  readonly options?: NavigationOptions;
}

/** Maps a domain screen node to its React Navigation screen component. */
export const buildScreen = (screen: ScreenNode): BuiltScreen => ({
  name: screen.name,
  component: getTransitionScreenComponent(screen),
  options: screen.options,
});
