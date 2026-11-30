/**
 * =============================================================================
 * useDesignTokenContext
 * =============================================================================
 *
 * Purpose
 * -------
 * Provides access to the Design Token Context.
 *
 * Responsibilities
 * ----------------
 * • Read Design Token Context
 * • Ensure provider exists
 * • Return design tokens
 *
 * Does NOT:
 * - Build design tokens
 * - Modify token values
 * - Render UI
 *
 * =============================================================================
 */

import { useContext } from 'react';

import { DesignTokenContext } from './DesignTokenContext';

import type { DesignTokens } from '../types';

/**
 * Returns the Design Token Context.
 *
 * @throws Error if used outside DesignTokenProvider.
 */
export const useDesignTokenContext = (): DesignTokens => {
  const context = useContext(DesignTokenContext);
  console.log('Context =', context);
  if (context === null) {
    throw new Error(
      'useDesignTokenContext must be used within a DesignTokenProvider.',
    );
  }

  return context;
};
