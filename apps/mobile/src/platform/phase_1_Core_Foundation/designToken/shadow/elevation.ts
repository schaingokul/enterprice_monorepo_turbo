/**
 * =============================================================================
 * Elevation Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines application layer hierarchy values.
 *
 * Responsibilities
 * ----------------
 * • Control stacking order
 * • Maintain consistent UI layering
 * • Prevent z-index conflicts
 *
 * Does NOT
 * ----------
 * • Define shadows
 * • Define animations
 *
 * Rules
 * -----
 * • Never hardcode zIndex values
 * • Use Elevation tokens
 *
 * Example
 * -------
 * ❌ zIndex: 9999
 *
 * ✅ zIndex: Elevation.modal
 *
 * =============================================================================
 */

export const Elevation = {
  /**
   * Base application content
   */
  base: 0,

  /**
   * Cards and normal surfaces
   */
  card: 10,

  /**
   * Sticky elements
   *
   * Example:
   * Header
   * Navigation
   */
  sticky: 100,

  /**
   * Dropdown menus
   */
  dropdown: 200,

  /**
   * Floating buttons
   */
  floating: 300,

  /**
   * Tooltip layer
   */
  tooltip: 400,

  /**
   * Bottom sheet
   */
  bottomSheet: 500,

  /**
   * Modal dialogs
   */
  modal: 600,

  /**
   * Full screen overlays
   */
  overlay: 700,

  /**
   * Toast notifications
   */
  toast: 800,

  /**
   * Emergency layer
   *
   * Example:
   * Global error message
   */
  maximum: 999,
} as const;

export type ElevationToken = keyof typeof Elevation;

export type ElevationValue = (typeof Elevation)[ElevationToken];
