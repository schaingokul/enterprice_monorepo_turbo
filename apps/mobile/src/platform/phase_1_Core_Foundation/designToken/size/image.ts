/**
 * =============================================================================
 * Image Size Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines standard image dimensions used throughout the application.
 *
 * Responsibilities
 * ----------------
 * • Thumbnail sizes
 * • Product image sizes
 * • Banner sizes
 * • Hero image sizes
 * • Card image sizes
 *
 * Does NOT
 * ----------
 * • Avatar sizes
 * • Icon sizes
 * • Component sizes
 *
 * Rules
 * -----
 * • Never hardcode image dimensions
 * • Use ImageSize tokens
 *
 * =============================================================================
 */

export const ImageSize = {
  /**
   * ===========================================================================
   * Square Images
   * ===========================================================================
   */

  thumbnailXs: 40,

  thumbnailSm: 60,

  thumbnailMd: 80,

  thumbnailLg: 120,

  thumbnailXl: 160,

  /**
   * ===========================================================================
   * Card Images
   * ===========================================================================
   */

  cardSmHeight: 120,

  cardMdHeight: 180,

  cardLgHeight: 240,

  /**
   * ===========================================================================
   * Banner Heights
   * ===========================================================================
   */

  bannerSmHeight: 120,

  bannerMdHeight: 180,

  bannerLgHeight: 240,

  /**
   * ===========================================================================
   * Hero Images
   * ===========================================================================
   */

  heroSmHeight: 280,

  heroMdHeight: 360,

  heroLgHeight: 480,
} as const;

export type ImageSizeToken = keyof typeof ImageSize;

export type ImageSizeValue = (typeof ImageSize)[ImageSizeToken];
