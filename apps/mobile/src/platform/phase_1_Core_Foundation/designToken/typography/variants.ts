/**
 * =============================================================================
 * Typography Variants
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines reusable typography styles for the application.
 *
 * Responsibilities
 * ----------------
 * • Compose typography primitives
 * • Provide reusable text variants
 * • Keep typography consistent across the application
 *
 * Rules
 * -----
 * • Never hardcode typography inside components
 * • Always compose from typography tokens
 * • Variants should remain immutable
 *
 * =============================================================================
 */

import { TextStyle } from 'react-native';

import {
  FontFamily,
  FontSize,
  FontWeight,
  LetterSpacing,
  LineHeight,
} from './tokens';
import { Typography } from './typography';

/**
 * Helper type for all typography variants.
 */
export type TypographyVariant = Readonly<TextStyle>;

export const TypographyVariants = {
  /**
   * ===========================================================================
   * Display
   * ===========================================================================
   */

  displayLarge: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.displayLg,
    fontWeight: FontWeight.bold,
    lineHeight: LineHeight.displayLg,
    letterSpacing: LetterSpacing.tighter,
  },

  displayMedium: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.displayMd,
    fontWeight: FontWeight.bold,
    lineHeight: LineHeight.displayMd,
    letterSpacing: LetterSpacing.tight,
  },

  displaySmall: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.displaySm,
    fontWeight: FontWeight.bold,
    lineHeight: LineHeight.displaySm,
    letterSpacing: LetterSpacing.tight,
  },

  /**
   * ===========================================================================
   * Headings
   * ===========================================================================
   */

  heading1: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.xxxl,
    fontWeight: FontWeight.bold,
    lineHeight: LineHeight.xxxl,
    letterSpacing: LetterSpacing.tight,
  },

  heading2: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    lineHeight: LineHeight.xxl,
    letterSpacing: LetterSpacing.normal,
  },

  heading3: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.xl,
    fontWeight: FontWeight.semiBold,
    lineHeight: LineHeight.xl,
    letterSpacing: LetterSpacing.normal,
  },

  heading4: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semiBold,
    lineHeight: LineHeight.lg,
    letterSpacing: LetterSpacing.normal,
  },

  /**
   * ===========================================================================
   * Titles
   * ===========================================================================
   */

  titleLarge: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.xl,
    fontWeight: FontWeight.medium,
    lineHeight: LineHeight.xl,
    letterSpacing: LetterSpacing.normal,
  },

  titleMedium: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.lg,
    fontWeight: FontWeight.medium,
    lineHeight: LineHeight.lg,
    letterSpacing: LetterSpacing.normal,
  },

  titleSmall: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    lineHeight: LineHeight.md,
    letterSpacing: LetterSpacing.normal,
  },

  /**
   * ===========================================================================
   * Body
   * ===========================================================================
   */

  bodyLarge: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.lg,
    fontWeight: FontWeight.regular,
    lineHeight: LineHeight.lg,
    letterSpacing: LetterSpacing.normal,
  },

  bodyMedium: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.md,
    fontWeight: FontWeight.regular,
    lineHeight: LineHeight.md,
    letterSpacing: LetterSpacing.normal,
  },

  bodySmall: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.regular,
    lineHeight: LineHeight.sm,
    letterSpacing: LetterSpacing.normal,
  },

  /**
   * ===========================================================================
   * Labels
   * ===========================================================================
   */

  labelLarge: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    lineHeight: LineHeight.md,
    letterSpacing: LetterSpacing.loose,
  },

  labelMedium: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    lineHeight: LineHeight.sm,
    letterSpacing: LetterSpacing.loose,
  },

  labelSmall: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
    lineHeight: LineHeight.xs,
    letterSpacing: LetterSpacing.wider,
  },

  /**
   * ===========================================================================
   * Caption
   * ===========================================================================
   */

  caption: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.xs,
    fontWeight: FontWeight.regular,
    lineHeight: LineHeight.xs,
    letterSpacing: LetterSpacing.normal,
  },

  /**
   * ===========================================================================
   * Overline
   * ===========================================================================
   */

  overline: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.xxs,
    fontWeight: FontWeight.medium,
    lineHeight: LineHeight.xxs,
    letterSpacing: LetterSpacing.widest,
    textTransform: 'uppercase',
  },

  /**
   * ===========================================================================
   * Button
   * ===========================================================================
   */

  button: {
    fontFamily: FontFamily.primary,
    fontSize: FontSize.md,
    fontWeight: FontWeight.semiBold,
    lineHeight: LineHeight.md,
    letterSpacing: LetterSpacing.loose,
  },
} as const satisfies Record<string, TypographyVariant>;

export type TypographyVariantName = keyof typeof TypographyVariants;
export type TypographyType = typeof Typography;
