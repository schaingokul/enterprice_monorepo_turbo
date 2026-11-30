import { FontFamily } from './fonts';
import { TypographyVariants } from './variants';

import { FontSize, FontWeight, LineHeight, LetterSpacing } from './tokens';

export const Typography = {
  fonts: FontFamily,

  variants: TypographyVariants,

  fontSize: FontSize,

  fontWeight: FontWeight,

  lineHeight: LineHeight,

  letterSpacing: LetterSpacing,
} as const;
