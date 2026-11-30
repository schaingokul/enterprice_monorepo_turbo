/**
 * =============================================================================
 * Icon Size Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines standard icon sizes used across the application.
 *
 * Responsibilities
 * ----------------
 * • Icon dimensions
 * • SVG size
 * • Vector icon size
 *
 * Does NOT
 * ----------
 * • Component height
 * • Avatar size
 * • Image size
 *
 * Rules
 * -----
 * • Never hardcode icon size
 * • Icons must use IconSize tokens
 *
 * Example
 * -------
 * ❌ size={17}
 * ❌ size={29}
 *
 * ✅ size={IconSize.md}
 *
 * =============================================================================
 */

export const IconSize = {
  /**
   * 12px
   */
  xxs: 12,

  /**
   * 16px
   */
  xs: 16,

  /**
   * 20px
   */
  sm: 20,

  /**
   * 24px
   */
  md: 24,

  /**
   * 28px
   */
  lg: 28,

  /**
   * 32px
   */
  xl: 32,

  /**
   * 40px
   */
  xxl: 40,

  /**
   * 48px
   */
  xxxl: 48,

  /**
   * 64px
   */
  display: 64,
} as const;

export type IconSizeToken = keyof typeof IconSize;

export type IconSizeValue = (typeof IconSize)[IconSizeToken];
