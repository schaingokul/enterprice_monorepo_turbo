
import React from 'react';

import type {
  NavigationTree,
} from '../models/NavigationTree';

import {
  RootBuilder,
} from '../builders/RootBuilder';

interface NavigationRendererProps {
  tree: NavigationTree;
}

export const NavigationRenderer: React.FC<
  NavigationRendererProps
> = ({ tree }) => {
  return (
    <RootBuilder tree={tree} />
  );
};