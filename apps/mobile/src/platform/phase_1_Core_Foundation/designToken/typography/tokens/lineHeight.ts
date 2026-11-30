/**
 * =============================================================================
 * Line Height Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines the standard line height scale used throughout the application.
 *
 * Responsibilities
 * ----------------
 * • Centralize line height values
 * • Improve text readability
 * • Support typography variants
 *
 * Rules
 * -----
 * • No font sizes
 * • No font weight
 * • No font family
 * • No business logic
 * • Components should NEVER hardcode lineHeight
 *
 * Example
 * -------
 * ❌ lineHeight: 22
 * ❌ lineHeight: 28
 *
 * ✅ lineHeight: LineHeight.md
 * ✅ lineHeight: LineHeight.xl
 *
 * =============================================================================
 */

export const LineHeight = {
  /**
   * 12
   */
  xxs: 12,

  /**
   * 16
   */
  xs: 16,

  /**
   * 20
   */
  sm: 20,

  /**
   * 24
   */
  md: 24,

  /**
   * 28
   */
  lg: 28,

  /**
   * 32
   */
  xl: 32,

  /**
   * 36
   */
  xxl: 36,

  /**
   * 44
   */
  xxxl: 44,

  /**
   * 52
   */
  displaySm: 52,

  /**
   * 64
   */
  displayMd: 64,

  /**
   * 72
   */
  displayLg: 72,
} as const;

export type LineHeightToken = keyof typeof LineHeight;

export type LineHeightValue = (typeof LineHeight)[LineHeightToken];
