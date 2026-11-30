/**
 * =============================================================================
 * Design Token Types
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines the public Design Token Engine contract.
 *
 * Responsibilities
 * ----------------
 * • Define exposed token structure
 * • Keep Playground and Engine synchronized
 *
 * Does NOT
 * --------
 * • Store token values
 * • Build tokens
 * • Validate tokens
 *
 * =============================================================================
 */

import type { ColorsType } from '../color';
import type { SpacingType } from '../spacing';
import type { TypographyType } from '../typography';
import type { RadiusType } from '../radius';
import type { SizeType } from '../size';
import type { ShadowTokensType } from '../shadow';
import type { BorderType } from '../border';
import type { AnimationType } from '../animation';
import type { OpacityType } from '../opacity';
import type { ZIndexType } from '../zIndex';

/**
 * Generic Design Token Group.
 */
export type DesignTokenGroup = Record<string, unknown>;

/**
 * Complete Design Token collection.
 */
export interface DesignTokens {
  /**
   * Color Tokens
   */
  colors: ColorsType;

  /**
   * Spacing Tokens
   */
  spacing: SpacingType;

  /**
   * Typography Tokens
   */
  typography: TypographyType;

  /**
   * Radius Tokens
   */
  radius: RadiusType;

  /**
   * Size Tokens
   */
  size: SizeType;

  /**
   * Shadow Tokens
   */
  shadow: ShadowTokensType;

  /**
   * Border Tokens
   */
  border: BorderType;

  /**
   * Animation Tokens
   */
  animation: AnimationType;

  /**
   * Opacity Tokens
   */
  opacity: OpacityType;

  /**
   * ZIndex Tokens
   */
  zIndex: ZIndexType;
}
