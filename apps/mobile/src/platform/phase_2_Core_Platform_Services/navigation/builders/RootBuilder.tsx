import React from 'react';

import type {
  NavigationTree,
} from '../models';

import {
  NavigatorBuilder,
} from './NavigatorBuilder';

export interface RootBuilderProps {
  readonly tree: NavigationTree;
}

export const RootBuilder: React.FC<
  RootBuilderProps
> = ({ tree }) => {
  const root = tree?.root;

  if (!root) {
    throw new Error(
      '[RootBuilder] Navigation tree root navigator is missing.',
    );
  }
  if (root.type !== 'stack') {
    throw new Error(
     `[RootBuilder] Root navigator must be a stack. Received: ${root.type}`,
    );
  }

  return (
    <NavigatorBuilder navigator={root} />
  );
};
