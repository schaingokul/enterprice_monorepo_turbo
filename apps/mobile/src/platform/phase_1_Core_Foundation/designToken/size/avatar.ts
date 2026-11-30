/**
 * =============================================================================
 * Avatar Size Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines standard avatar dimensions used throughout the application.
 *
 * Responsibilities
 * ----------------
 * • User avatar sizes
 * • Team member avatars
 * • Group avatars
 * • Profile images
 *
 * Does NOT
 * ----------
 * • Icon sizes
 * • Component sizes
 * • Image sizes
 *
 * Rules
 * -----
 * • Never hardcode avatar dimensions
 * • Use AvatarSize tokens
 *
 * =============================================================================
 */

export const AvatarSize = {
  /**
   * Extra Small
   */
  xs: 24,

  /**
   * Small
   */
  sm: 32,

  /**
   * Medium
   */
  md: 40,

  /**
   * Large
   */
  lg: 48,

  /**
   * Extra Large
   */
  xl: 64,

  /**
   * Double Extra Large
   */
  xxl: 80,

  /**
   * Display Avatar
   */
  display: 120,
} as const;

export type AvatarSizeToken = keyof typeof AvatarSize;

export type AvatarSizeValue = (typeof AvatarSize)[AvatarSizeToken];
