/**
 * =============================================================================
 * Letter Spacing Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines the standard letter spacing scale used throughout the application.
 *
 * Responsibilities
 * ----------------
 * • Centralize letter spacing values
 * • Improve typography consistency
 * • Support typography variants
 *
 * Rules
 * -----
 * • No font sizes
 * • No font weights
 * • No font family
 * • No business logic
 * • Components should NEVER hardcode letterSpacing
 *
 * Example
 * -------
 * ❌ letterSpacing: 0.2
 * ❌ letterSpacing: -0.5
 *
 * ✅ letterSpacing: LetterSpacing.normal
 * ✅ letterSpacing: LetterSpacing.tight
 *
 * =============================================================================
 */

export const LetterSpacing = {
  /**
   * Very tight
   */
  tighter: -1,

  /**
   * Tight
   */
  tight: -0.5,

  /**
   * Slightly tight
   */
  semiTight: -0.25,

  /**
   * Default
   */
  normal: 0,

  /**
   * Slightly loose
   */
  semiLoose: 0.25,

  /**
   * Loose
   */
  loose: 0.5,

  /**
   * Very loose
   */
  wider: 1,

  /**
   * Extra wide
   */
  widest: 2,
} as const;

export type LetterSpacingToken = keyof typeof LetterSpacing;

export type LetterSpacingValue = (typeof LetterSpacing)[LetterSpacingToken];
