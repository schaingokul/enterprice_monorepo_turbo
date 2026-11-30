
import React from 'react';
import type { NavigationNode } from '../models/NavigationNode';
import { NestedNavigator } from './NestedNavigator';
import { buildScreen } from './ScreenBuilder';

export interface NavigationNodeRendererProps {
  readonly node: NavigationNode;
}

export const NavigationNodeRenderer: React.FC<
  NavigationNodeRendererProps
> = ({ node }) => {
  switch (node.type) {
    case 'screen': {
      const { component: ScreenComponent } = buildScreen(node);
      return <ScreenComponent />;
    }

    case 'navigator':
      return (
        <NestedNavigator navigator={node.navigator} />
      );

    default: {
      const exhaustiveCheck: never = node;
      throw new Error(
        `Unsupported navigation node: ${exhaustiveCheck}`,
      );
    }
  }
};
