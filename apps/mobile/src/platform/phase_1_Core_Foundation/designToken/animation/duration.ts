/**
 * =============================================================================
 * Animation Duration Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines standard animation timing values.
 *
 * Responsibilities
 * ----------------
 * • Provide consistent animation duration
 * • Avoid random timing values
 * • Improve UX consistency
 *
 * Does NOT
 * ----------
 * • Define animation behavior
 * • Define easing curves
 * • Control components
 *
 * Rules
 * -----
 * • Never hardcode milliseconds
 * • Use Duration tokens
 *
 * Example
 * -------
 * ❌ duration: 250
 *
 * ✅ duration: Duration.normal
 *
 * =============================================================================
 */

export const Duration = {
  /**
   * No animation
   *
   * Example:
   * Instant state change
   */
  instant: 0,

  /**
   * Extremely fast transition
   *
   * Example:
   * Icon change
   */
  fastest: 100,

  /**
   * Fast interaction
   *
   * Example:
   * Button press
   */
  fast: 150,

  /**
   * Default animation speed
   *
   * Example:
   * Modal open
   * Dropdown
   */
  normal: 250,

  /**
   * Smooth transition
   *
   * Example:
   * Screen transition
   */
  slow: 400,

  /**
   * Large movement
   *
   * Example:
   * Drawer
   * Bottom sheet
   */
  slower: 600,

  /**
   * Complex animation
   *
   * Example:
   * Onboarding animation
   */
  slowest: 1000,
} as const;

export type DurationToken = keyof typeof Duration;

export type DurationValue = (typeof Duration)[DurationToken];
