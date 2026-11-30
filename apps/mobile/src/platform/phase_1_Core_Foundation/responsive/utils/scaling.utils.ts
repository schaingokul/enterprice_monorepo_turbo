/**
 * =============================================================================
 * Scaling Utilities
 * =============================================================================
 *
 * Responsible for:
 * - Width scaling
 * - Height scaling
 * - Font scaling
 * - Percentage calculation
 * =============================================================================
 */

import {
  DESIGN_REFERENCE,
  SCALE_LIMITS,
} from '../constants/responsive.constants';

const DEFAULT_MODERATE_FACTOR = 0.5;

const clampScale = (value: number) => {
  return Math.min(SCALE_LIMITS.MAX, Math.max(SCALE_LIMITS.MIN, value));
};

export const scale = (size: number, screenWidth: number) => {
  const factor = clampScale(screenWidth / DESIGN_REFERENCE.WIDTH);

  return size * factor;
};

export const verticalScale = (size: number, screenHeight: number) => {
  const factor = clampScale(screenHeight / DESIGN_REFERENCE.HEIGHT);

  return size * factor;
};

export const moderateScale = (
  size: number,
  screenWidth: number,
  factor = DEFAULT_MODERATE_FACTOR,
) => {
  return size + (scale(size, screenWidth) - size) * factor;
};

export const responsiveWidth = (percentage: number, screenWidth: number) => {
  return (screenWidth * percentage) / 100;
};

export const responsiveHeight = (percentage: number, screenHeight: number) => {
  return (screenHeight * percentage) / 100;
};

export const fontScale = (size: number, scaleFactor: number) => {
  if (scaleFactor <= 0) {
    return size;
  }

  return size / scaleFactor;
};
