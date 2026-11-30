import React from 'react';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import type {
  ModalNavigator,
  NavigationNode,
} from '../models';

import {
  NestedNavigator,
} from './NestedNavigator';
import { buildScreen } from './ScreenBuilder';
import {
  mergeModalNavigationOptions,
  toModalOptions,
} from './ModalOptionsMapper';

const Modal =
  createNativeStackNavigator();

export interface ModalBuilderProps {
  navigator: ModalNavigator;
}

export const ModalBuilder: React.FC<
  ModalBuilderProps
> = ({ navigator }) => {
  return (
    <Modal.Navigator
      screenOptions={toModalOptions(navigator.options, false)}
    >
      {navigator.children.map(
        (child: NavigationNode) => {
          if (child.type === 'screen') {
            const screen = buildScreen(child);

            return (
              <Modal.Screen
                key={screen.name}
                name={screen.name}
                component={screen.component}
                options={toModalOptions(screen.options)}
              />
            );
          }

          return (
            <Modal.Screen
              key={child.navigator.name}
              name={child.navigator.name}
              options={toModalOptions(
                mergeModalNavigationOptions(
                  child.navigator.options,
                  child.options,
                ),
              )}
            >
              {() => <NestedNavigator navigator={child.navigator} />}
            </Modal.Screen>
          );
        },
      )}
    </Modal.Navigator>
  );
};
