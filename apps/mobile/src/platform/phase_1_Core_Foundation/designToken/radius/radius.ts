/**
 * =============================================================================
 * Radius Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines the standard border radius scale used throughout the application.
 *
 * Responsibilities
 * ----------------
 * • Centralize border radius values
 * • Ensure consistent rounded corners
 * • Support reusable UI components
 *
 * Rules
 * -----
 * • No business logic
 * • No calculations
 * • Components should NEVER hardcode borderRadius
 *
 * Example
 * -------
 * ❌ borderRadius: 12
 * ❌ borderRadius: 18
 *
 * ✅ borderRadius: Radius.md
 * ✅ borderRadius: Radius.xl
 *
 * =============================================================================
 */

export const Radius = {
  /**
   * Sharp corners
   */
  none: 0,

  /**
   * Extra Small
   */
  xs: 2,

  /**
   * Small
   */
  sm: 4,

  /**
   * Medium
   */
  md: 8,

  /**
   * Large
   */
  lg: 12,

  /**
   * Extra Large
   */
  xl: 16,

  /**
   * Double Extra Large
   */
  xxl: 24,

  /**
   * Rounded Card
   */
  xxxl: 32,

  /**
   * Circular Button
   */
  pill: 999,

  /**
   * Perfect Circle
   */
  full: 9999,
} as const;

export type RadiusToken = keyof typeof Radius;

export type RadiusValue = (typeof Radius)[RadiusToken];

export type RadiusType = typeof Radius;
