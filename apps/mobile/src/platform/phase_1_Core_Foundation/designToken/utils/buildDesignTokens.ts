/**
 * =============================================================================
 * Build Design Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Builds the public Design Token collection.
 *
 * Does NOT:
 * - Validate tokens
 * - Modify token values
 * - Use React
 *
 * =============================================================================
 */

import { Colors, ColorsType } from '../color';
import { Spacing, SpacingType } from '../spacing';
import { Typography, TypographyType } from '../typography';
import { ShadowTokens, ShadowTokensType } from '../shadow';
import { Size, SizeType } from '../size';
import { ZIndex, ZIndexType } from '../zIndex';
import { Radius, RadiusType } from '../radius';
import { Border, BorderType } from '../border';
import { Animation, AnimationType } from '../animation';
import { Opacity, OpacityType } from '../opacity';

export interface DesignTokens {
  colors: ColorsType;
  spacing: SpacingType;
  typography: TypographyType;
  radius: RadiusType;
  size: SizeType;
  shadow: ShadowTokensType;
  border: BorderType;
  animation: AnimationType;
  opacity: OpacityType;
  zIndex: ZIndexType;
}

export const buildDesignTokens = (): DesignTokens => ({
  colors: Colors,

  spacing: Spacing,

  typography: Typography,

  radius: Radius,

  size: Size,

  shadow: ShadowTokens,

  border: Border,

  animation: Animation,

  opacity: Opacity,

  zIndex: ZIndex,
});
