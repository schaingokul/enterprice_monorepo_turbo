import React, { ComponentType } from 'react';
import Animated from 'react-native-reanimated';
import { StyleSheet } from 'react-native';

import type { ScreenNode } from '../models';
import { useScreenTransition } from '../transitions/hooks/useScreenTransition';

const wrappedScreens = new WeakMap<object, ComponentType<any>>();

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

/**
 * Wraps only screens that opt in to transitions. The wrapper is
 * cached by node identity so navigator renders do not remount screens.
 */
export function getTransitionScreenComponent(
  screen: ScreenNode,
): ComponentType<any> {
  if (!screen.transition?.enabled) {
    return screen.component;
  }

  const cached = wrappedScreens.get(screen);
  if (cached) return cached;

  const ScreenComponent = screen.component;
  const config = screen.transition;

  const TransitionScreen: React.FC<any> = props => {
    const { animatedStyle } = useScreenTransition(config);

    return (
      <Animated.View style={[styles.container, animatedStyle]}>
        <ScreenComponent {...props} />
      </Animated.View>
    );
  };

  TransitionScreen.displayName = `TransitionScreen(${screen.name})`;
  wrappedScreens.set(screen, TransitionScreen);
  return TransitionScreen;
}
