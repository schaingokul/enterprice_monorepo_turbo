/**
 * =============================================================================
 * Opacity Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines standard transparency values used throughout the application.
 *
 * Responsibilities
 * ----------------
 * • Disabled states
 * • Overlay transparency
 * • Muted content
 * • Subtle UI elements
 *
 * Does NOT
 * ----------
 * • Define colors
 * • Define animations
 *
 * Rules
 * -----
 * • Never hardcode opacity values
 * • Use Opacity tokens
 *
 * Example
 * -------
 * ❌ opacity: 0.5
 *
 * ✅ opacity: Opacity.disabled
 *
 * =============================================================================
 */

export const Opacity = {
  /**
   * Completely invisible
   */
  none: 0,

  /**
   * Very subtle
   *
   * Example:
   * Background overlays
   */
  subtle: 0.08,

  /**
   * Low visibility
   *
   * Example:
   * Disabled borders
   */
  low: 0.24,

  /**
   * Disabled elements
   *
   * Example:
   * Disabled buttons
   */
  disabled: 0.4,

  /**
   * Medium transparency
   *
   * Example:
   * Secondary overlays
   */
  medium: 0.6,

  /**
   * Muted content
   *
   * Example:
   * Placeholder text
   */
  muted: 0.7,

  /**
   * Strong visibility
   */
  high: 0.85,

  /**
   * Fully visible
   */
  full: 1,
} as const;

export type OpacityToken = keyof typeof Opacity;

export type OpacityValue = (typeof Opacity)[OpacityToken];

/**
 * Complete opacity token collection.
 */
export type OpacityType = typeof Opacity;
