/**
 * =============================================================================
 * Responsive Engine Constants
 * =============================================================================
 *
 * Purpose:
 * Central configuration for responsive behavior.
 *
 * Responsibilities:
 * - Design reference size
 * - Device categories
 * - Orientation values
 * - Breakpoints
 * - Scaling limits
 * - Accessibility values
 *
 * No logic should exist here.
 * =============================================================================
 */

export const DESIGN_REFERENCE = {
  WIDTH: 375,
  HEIGHT: 812,
} as const;

export const DEVICE = {
  MOBILE: 'mobile',
  TABLET: 'tablet',
  DESKTOP: 'desktop',
} as const;

export const ORIENTATION = {
  PORTRAIT: 'portrait',
  LANDSCAPE: 'landscape',
} as const;

export const BREAKPOINTS = {
  MOBILE: {
    MIN: 0,
    MAX: 767,
  },

  TABLET: {
    MIN: 768,
    MAX: 1023,
  },

  DESKTOP: {
    MIN: 1024,
  },
} as const;

export const SCALE_LIMITS = {
  MIN: 0.85,
  MAX: 1.3,
} as const;

export const ACCESSIBILITY = {
  MIN_TOUCH_SIZE: 44,
} as const;

export const PLATFORM = {
  IOS: 'ios',
  ANDROID: 'android',
  WEB: 'web',
} as const;
