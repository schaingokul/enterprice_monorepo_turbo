import React from 'react';
import type { Navigator } from '../models';
import { NavigatorBuilder } from './NavigatorBuilder';

export interface NestedNavigatorProps {
  readonly navigator: Navigator;
}

export const NestedNavigator: React.FC<
  NestedNavigatorProps
> = ({ navigator }) => {
  if (!navigator) {
    throw new Error(
      '[NestedNavigator] Navigator configuration is missing.',
    );
  }

  if (!Array.isArray(navigator.children)) {
    throw new Error(
      `[NestedNavigator] Invalid children for "${navigator.name}".`,
    );
  }

  return (
    <NavigatorBuilder navigator={navigator} />
  );
};
