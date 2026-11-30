import { LinkingOptions } from '@react-navigation/native';

import {
  NavigationTree,
} from '../models';

import {
  buildPrefixes,
} from './prefixes';

import {
  buildLinkingScreens,
} from './screens';

export function buildLinkingConfig(
  tree: NavigationTree,
): LinkingOptions<any> | undefined {
  if (!tree.linking?.enabled) {
    return undefined;
  }

  return {
    prefixes: buildPrefixes(
      tree.linking,
    ),

    config: {
      screens: buildLinkingScreens(
        tree,
      ),
    },
  };
}