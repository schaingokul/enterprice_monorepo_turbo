/**
 * =============================================================================
 * Font Family Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines the font families used throughout the application.
 *
 * Responsibilities
 * ----------------
 * • Register font family names
 * • Centralize typography font configuration
 * *
 * Rules
 * -----
 * • No font sizes
 * • No font weights
 * • No business logic
 * • Only font family definitions
 *
 * =============================================================================
 */

export const FontFamily = {
  /**
   * Default system font.
   */
  system: 'System',

  /**
   * Primary application font.
   *
   * Replace with your custom font
   * Example:
   * Inter
   * SF Pro Display
   * Roboto
   * Poppins
   */
  primary: 'System',

  /**
   * Secondary font.
   */
  secondary: 'System',

  /**
   * Monospace font.
   */
  mono: 'Courier',
} as const;

export type FontFamilyToken = keyof typeof FontFamily;

export type FontFamilyValue = (typeof FontFamily)[FontFamilyToken];
