/**
 * =============================================================================
 * Font Weight Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines the standard font weights used throughout the application.
 *
 * Responsibilities
 * ----------------
 * • Centralize font weight values
 * • Provide reusable typography weight tokens
 * • Ensure consistent text styling
 *
 * Rules
 * -----
 * • No font sizes
 * • No font family
 * • No line height
 * • No business logic
 * • Components should NEVER hardcode fontWeight values
 *
 * Example
 * -------
 * ❌ fontWeight: '700'
 * ❌ fontWeight: '400'
 *
 * ✅ fontWeight: FontWeight.bold
 * ✅ fontWeight: FontWeight.regular
 *
 * =============================================================================
 */

import { TextStyle } from 'react-native';

/**
 * React Native supported font weights.
 */
export const FontWeight = {
  thin: '100',

  extraLight: '200',

  light: '300',

  regular: '400',

  medium: '500',

  semiBold: '600',

  bold: '700',

  extraBold: '800',

  black: '900',
} as const satisfies Record<string, TextStyle['fontWeight']>;

export type FontWeightToken = keyof typeof FontWeight;

export type FontWeightValue = (typeof FontWeight)[FontWeightToken];
