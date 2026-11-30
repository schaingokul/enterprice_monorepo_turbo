import { Shadow } from './shadow';
import { Elevation } from './elevation';

/**
 * Complete shadow token collection.
 */
export const ShadowTokens = {
  styles: Shadow,
  elevation: Elevation,
} as const;

export type ShadowTokensType = typeof ShadowTokens;
