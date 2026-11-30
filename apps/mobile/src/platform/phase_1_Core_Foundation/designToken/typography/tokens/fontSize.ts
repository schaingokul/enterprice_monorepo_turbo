/**
 * =============================================================================
 * Font Size Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines the standard font size scale used throughout the application.
 *
 * Responsibilities
 * ----------------
 * • Centralize font sizes
 * • Ensure typography consistency
 * • Provide reusable size tokens
 *
 * Rules
 * -----
 * • No font weight
 * • No line height
 * • No font family
 * • No business logic
 * • Components should NEVER hardcode font sizes
 *
 * Example
 * -------
 * ❌ fontSize: 17
 * ❌ fontSize: 21
 *
 * ✅ fontSize: FontSize.md
 * ✅ fontSize: FontSize.xl
 *
 * =============================================================================
 */

export const FontSize = {
  /**
   * 10
   */
  xxs: 10,

  /**
   * 12
   */
  xs: 12,

  /**
   * 14
   */
  sm: 14,

  /**
   * 16
   */
  md: 16,

  /**
   * 18
   */
  lg: 18,

  /**
   * 20
   */
  xl: 20,

  /**
   * 24
   */
  xxl: 24,

  /**
   * 30
   */
  xxxl: 30,

  /**
   * 36
   */
  displaySm: 36,

  /**
   * 48
   */
  displayMd: 48,

  /**
   * 60
   */
  displayLg: 60,
} as const;

export type FontSizeToken = keyof typeof FontSize;

export type FontSizeValue = (typeof FontSize)[FontSizeToken];
