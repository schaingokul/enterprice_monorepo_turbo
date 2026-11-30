/**
 * =============================================================================
 * useResponsive Hook
 * =============================================================================
 *
 * Main API of Responsive Engine.
 *
 * Responsibilities:
 * - Read device dimensions
 * - Read accessibility information
 * - Compose responsive state
 *
 * It should NOT contain:
 * - Scaling logic
 * - Breakpoint calculations
 * - Business logic
 *
 * =============================================================================
 */

import { PixelRatio, useWindowDimensions } from 'react-native';

import { useMemo } from 'react';

import { getDeviceType, getOrientation } from '../utils/breakpoint.utils';

import { DEVICE, ORIENTATION } from '../constants/responsive.constants';

import { ResponsiveInfo } from '../types/responsive.types';

export const useResponsive = (): ResponsiveInfo => {
  /**
   * React Native optimized dimension listener.
   *
   * Automatically updates on:
   * - Rotation
   * - Split screen
   * - Tablet resize
   */
  const { width, height } = useWindowDimensions();

  const pixelRatio = PixelRatio.get();

  const fontScale = PixelRatio.getFontScale();

  const responsive = useMemo(() => {
    const device = getDeviceType(width);

    const orientation = getOrientation(width, height);

    return {
      width,

      height,

      device,

      breakpoint: device,

      orientation,

      pixelRatio,

      fontScale,

      isMobile: device === DEVICE.MOBILE,

      isTablet: device === DEVICE.TABLET,

      isDesktop: device === DEVICE.DESKTOP,

      isPortrait: orientation === ORIENTATION.PORTRAIT,

      isLandscape: orientation === ORIENTATION.LANDSCAPE,
    };
  }, [width, height, pixelRatio, fontScale]);

  return responsive;
};
