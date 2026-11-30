/**
 * =============================================================================
 * Shadow Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines reusable shadow styles for React Native components.
 *
 * Responsibilities
 * ----------------
 * • Standardize elevation
 * • Standardize iOS shadows
 * • Provide reusable shadow presets
 *
 * Rules
 * -----
 * • Never hardcode shadow values
 * • Components must use Shadow tokens
 *
 * Example
 * -------
 * ❌ elevation: 8
 * ❌ shadowRadius: 12
 *
 * ✅ ...Shadow.md
 *
 * =============================================================================
 */

import { ViewStyle } from 'react-native';

export const Shadow = {
  /**
   * No Shadow
   */
  none: {} as ViewStyle,

  /**
   * Extra Small
   */
  xs: {
    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 1,
    },

    shadowOpacity: 0.05,

    shadowRadius: 2,

    elevation: 1,
  } as ViewStyle,

  /**
   * Small
   */
  sm: {
    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.08,

    shadowRadius: 4,

    elevation: 2,
  } as ViewStyle,

  /**
   * Medium
   */
  md: {
    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.12,

    shadowRadius: 8,

    elevation: 4,
  } as ViewStyle,

  /**
   * Large
   */
  lg: {
    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 8,
    },

    shadowOpacity: 0.16,

    shadowRadius: 12,

    elevation: 8,
  } as ViewStyle,

  /**
   * Extra Large
   */
  xl: {
    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 12,
    },

    shadowOpacity: 0.2,

    shadowRadius: 18,

    elevation: 12,
  } as ViewStyle,
} as const;

export type ShadowToken = keyof typeof Shadow;

export type ShadowStyle = (typeof Shadow)[ShadowToken];
