/**
 * =============================================================================
 * Animation Easing Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines standard animation easing curves.
 *
 * Responsibilities
 * ----------------
 * • Provide consistent motion behavior
 * • Standardize transitions
 * • Improve user experience
 *
 * Does NOT
 * ----------
 * • Control animation duration
 * • Execute animations
 * • Manage components
 *
 * Rules
 * -----
 * • Never define custom easing values inside components
 * • Use Easing tokens
 *
 * Example
 * -------
 * ❌ easing: 'ease-in-out'
 *
 * ✅ easing: Easing.easeInOut
 *
 * =============================================================================
 */

/**
 * Easing values are compatible with
 * React Native Animated API.
 *
 * These strings can be mapped to
 * platform animation libraries.
 */

export const Easing = {
  /**
   * Constant speed
   *
   * Example:
   * Linear progress
   */
  linear: 'linear',

  /**
   * Starts slowly and accelerates
   *
   * Example:
   * Enter animations
   */
  easeIn: 'ease-in',

  /**
   * Starts quickly and slows down
   *
   * Example:
   * Closing animations
   */
  easeOut: 'ease-out',

  /**
   * Smooth start and end
   *
   * Example:
   * General UI transitions
   */
  easeInOut: 'ease-in-out',

  /**
   * Smooth movement
   *
   * Example:
   * Cards
   * Screen transitions
   */
  smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',

  /**
   * Emphasized movement
   *
   * Example:
   * Large UI transitions
   */
  emphasized: 'cubic-bezier(0.2, 0, 0, 1)',
} as const;

export type EasingToken = keyof typeof Easing;

export type EasingValue = (typeof Easing)[EasingToken];
