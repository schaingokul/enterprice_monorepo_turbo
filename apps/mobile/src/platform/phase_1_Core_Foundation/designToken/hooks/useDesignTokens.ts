/**
 * =============================================================================
 * useDesignTokens
 * =============================================================================
 *
 * Purpose
 * -------
 * Provides access to the application's Design Tokens.
 *
 * =============================================================================
 */

import type { DesignTokens } from '../types';

import { useDesignTokenContext } from '../provider';

/**
 * Returns the application's Design Tokens.
 */
export const useDesignTokens = (): DesignTokens => {
  return useDesignTokenContext();
};

