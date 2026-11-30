import React from 'react';

import {
  NavigationContainer as ReactNavigationContainer,
} from '@react-navigation/native';

import {
  NavigationTree,
} from './models';

import {
  RootBuilder,
} from './builders';

import {
  navigationRef,
} from './services/NavigationRef';

import {
  buildLinkingConfig,
} from './linking';

export interface NavigationContainerProps {
  tree: NavigationTree;
}

export const NavigationContainer: React.FC<
  NavigationContainerProps
> = ({ tree }) => {
  const linking =
    buildLinkingConfig(tree);

  return (
    <ReactNavigationContainer
      ref={navigationRef}
      linking={linking}
    >
      <RootBuilder
        tree={tree}
      />
    </ReactNavigationContainer>
  );
};