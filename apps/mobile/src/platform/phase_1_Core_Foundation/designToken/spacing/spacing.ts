/**
 * =============================================================================
 * Spacing Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines the spacing scale used throughout the application.
 *
 * Responsibilities
 * ----------------
 * • Margin
 * • Padding
 * • Gap
 * • Layout spacing
 *
 * Rules
 * -----
 * • No business logic
 * • No calculations
 * • Immutable tokens
 * • Components should NEVER use magic numbers
 *
 * Example
 * -------
 * ❌ padding: 13
 * ❌ margin: 27
 *
 * ✅ padding: Spacing.md
 * ✅ margin: Spacing.xl
 *
 * =============================================================================
 */

export const Spacing = {
  /**
   * 0px
   */
  none: 0,

  /**
   * 2px
   */
  xxxs: 2,

  /**
   * 4px
   */
  xxs: 4,

  /**
   * 8px
   */
  xs: 8,

  /**
   * 12px
   */
  sm: 12,

  /**
   * 16px
   */
  md: 16,

  /**
   * 20px
   */
  lg: 20,

  /**
   * 24px
   */
  xl: 24,

  /**
   * 32px
   */
  xxl: 32,

  /**
   * 40px
   */
  xxxl: 40,

  /**
   * 48px
   */
  huge: 48,

  /**
   * 56px
   */
  massive: 56,

  /**
   * 64px
   */
  giant: 64,
} as const;

export type SpacingToken = keyof typeof Spacing;

export type SpacingValue = (typeof Spacing)[SpacingToken];

/**
 * Complete spacing token collection type.
 */
export type SpacingType = typeof Spacing;
