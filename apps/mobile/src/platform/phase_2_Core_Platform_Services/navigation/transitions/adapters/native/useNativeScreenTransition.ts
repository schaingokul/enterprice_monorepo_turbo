
import { useMemo } from 'react';

import { useWindowDimensions } from 'react-native';

import {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

import {
  ReanimatedTransitionDriverFactory,
} from './ReanimatedTransitionDriverFactory';

import type {
  ScreenTransitionConfig,
} from '../../TransitionConfig';
import { TransitionControllerFactory } from '../../controllers/TransitionControllerFactory';

export function useNativeScreenTransition(
  config: ScreenTransitionConfig,
) {
  // --------------------------------------------
  // SCREEN DIMENSIONS
  // --------------------------------------------

  const { width, height } = useWindowDimensions();

  // --------------------------------------------
  // SHARED VALUES
  // --------------------------------------------

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);

  // --------------------------------------------
  // ANIMATED STYLE
  // --------------------------------------------

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
    opacity: opacity.value,
  }));

  // --------------------------------------------
  // TRANSITION DRIVER
  // --------------------------------------------

  const driver = useMemo(() => {
    const factory = new ReanimatedTransitionDriverFactory();

    return factory.create(
      {
        translateX,
        translateY,
        opacity,
      },
      {
        width,
        height,
      },
    );
  }, [
    translateX,
    translateY,
    opacity,
    width,
    height,
  ]);

    // --------------------------------------------
  // TRANSITION CONTROLLER
  // --------------------------------------------

  const controller = useMemo(() => {
    const factory = new TransitionControllerFactory();

    return factory.create(driver, config);
  }, [driver, config]);

  // --------------------------------------------
  // RETURN
  // --------------------------------------------

  return {
    driver,
    controller,
    animatedStyle,

    values: {
      translateX,
      translateY,
      opacity,
    },

    dimensions: {
      width,
      height,
    },
  };
}
