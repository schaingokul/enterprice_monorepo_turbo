/**
 * =============================================================================
 * State Color Tokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Defines reusable colors representing UI states.
 *
 * Responsibilities
 * ----------------
 * • Success
 * • Warning
 * • Error
 * • Info
 * • Disabled
 *
 * Rules
 * -----
 * • Always reference Palette
 * • No HEX values
 * • No business logic
 * • Independent from Theme Engine
 *
 * =============================================================================
 */

import { Palette } from './palette';

export const StateColors = {
  /**
   * Success
   */
  success: {
    background: Palette.green[50],
    border: Palette.green[300],
    text: Palette.green[700],
    icon: Palette.green[600],
  },

  /**
   * Warning
   */
  warning: {
    background: Palette.yellow[50],
    border: Palette.yellow[300],
    text: Palette.yellow[700],
    icon: Palette.yellow[600],
  },

  /**
   * Error
   */
  error: {
    background: Palette.red[50],
    border: Palette.red[300],
    text: Palette.red[700],
    icon: Palette.red[600],
  },

  /**
   * Information
   */
  info: {
    background: Palette.blue[50],
    border: Palette.blue[300],
    text: Palette.blue[700],
    icon: Palette.blue[600],
  },

  /**
   * Disabled
   */
  disabled: {
    background: Palette.gray[100],
    border: Palette.gray[300],
    text: Palette.gray[400],
    icon: Palette.gray[400],
  },
} as const;

export type StateColorsType = typeof StateColors;
