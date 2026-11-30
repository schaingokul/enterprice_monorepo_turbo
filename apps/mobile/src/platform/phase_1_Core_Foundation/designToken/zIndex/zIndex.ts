/**
 * =============================================================================
 * ZIndex Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines standard stacking order values.
 *
 * Responsibilities
 * ----------------
 * • Control component layer ordering
 * • Prevent random z-index values
 * • Maintain predictable stacking
 *
 * Does NOT
 * ----------
 * • Define business layers
 * • Handle rendering logic
 * • Manage animations
 *
 * Rules
 * -----
 * • Never use random zIndex values
 * • Use ZIndex tokens
 *
 * Example
 * -------
 * ❌ zIndex: 999
 *
 * ✅ zIndex: ZIndex.high
 *
 * =============================================================================
 */

export const ZIndex = {
  /**
   * Default layer
   */
  base: 0,

  /**
   * Background elements
   */
  background: 1,

  /**
   * Normal content
   */
  content: 10,

  /**
   * Floating elements
   *
   * Example:
   * Icons
   * Badges
   */
  floating: 20,

  /**
   * Sticky elements
   *
   * Example:
   * Header
   */
  sticky: 50,

  /**
   * Dropdown layer
   */
  dropdown: 100,

  /**
   * Overlay layer
   */
  overlay: 200,

  /**
   * Modal internal layer
   */
  modal: 300,

  /**
   * Highest application layer
   */
  maximum: 999,
} as const;

export type ZIndexToken = keyof typeof ZIndex;

export type ZIndexValue = (typeof ZIndex)[ZIndexToken];
/**
 * Complete ZIndex token collection.
 */
export type ZIndexType = typeof ZIndex;
