import { Palette } from './palette';
import { SemanticColors } from './semantic';
import { StateColors } from './state';

/**
 * Complete color token collection.
 */
export const Colors = {
  palette: Palette,
  semantic: SemanticColors,
  state: StateColors,
} as const;

export type ColorsType = typeof Colors;
