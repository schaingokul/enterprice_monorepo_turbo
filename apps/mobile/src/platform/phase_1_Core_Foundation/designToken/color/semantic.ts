/**
 * =============================================================================
 * Semantic Color Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Maps raw palette colors into meaningful design tokens.
 *
 * Responsibilities
 * ----------------
 * • Define application color roles
 * • Decouple components from raw palette values
 * • Serve as the foundation for Theme Engine
 *
 * Rules
 * -----
 * • Never hardcode HEX values
 * • Always reference Palette
 * • No business logic
 * • Theme Engine can override these values
 *
 * =============================================================================
 */

import { Palette } from './palette';

export const SemanticColors = {
  /**
   * Brand
   */
  primary: Palette.blue[600],
  primaryLight: Palette.blue[400],
  primaryDark: Palette.blue[800],

  secondary: Palette.gray[700],

  /**
   * Background
   */
  background: Palette.white,

  surface: Palette.gray[50],

  surfaceVariant: Palette.gray[100],

  /**
   * Text
   */
  textPrimary: Palette.gray[900],

  textSecondary: Palette.gray[600],

  textDisabled: Palette.gray[400],

  textInverse: Palette.white,

  /**
   * Border
   */
  border: Palette.gray[200],

  divider: Palette.gray[100],

  /**
   * Icons
   */
  iconPrimary: Palette.gray[900],

  iconSecondary: Palette.gray[600],

  iconDisabled: Palette.gray[400],

  /**
   * Overlay
   */
  overlay: 'rgba(0,0,0,0.45)',

  /**
   * Card
   */
  card: Palette.white,

  /**
   * Input
   */
  inputBackground: Palette.white,

  inputBorder: Palette.gray[300],

  inputPlaceholder: Palette.gray[400],

  /**
   * Link
   */
  link: Palette.blue[600],
} as const;

export type SemanticColorsType = typeof SemanticColors;
