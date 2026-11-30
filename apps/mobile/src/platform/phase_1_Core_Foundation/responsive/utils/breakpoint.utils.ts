/**
 * =============================================================================
 * Breakpoint Utilities
 * =============================================================================
 *
 * Responsible for:
 * - Device detection
 * - Orientation detection
 * =============================================================================
 */

import {
  BREAKPOINTS,
  DEVICE,
  ORIENTATION,
} from '../constants/responsive.constants';

import { DeviceType, Orientation } from '../types';

export const getDeviceType = (width: number): DeviceType => {
  if (width >= BREAKPOINTS.DESKTOP.MIN) {
    return DEVICE.DESKTOP;
  }

  if (width >= BREAKPOINTS.TABLET.MIN) {
    return DEVICE.TABLET;
  }

  return DEVICE.MOBILE;
};

export const getOrientation = (width: number, height: number): Orientation => {
  return width > height ? ORIENTATION.LANDSCAPE : ORIENTATION.PORTRAIT;
};
