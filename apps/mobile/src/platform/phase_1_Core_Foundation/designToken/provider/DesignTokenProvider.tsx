/**
 * =============================================================================
 * Design Token Provider
 * =============================================================================
 *
 * Purpose
 * -------
 * Provides Design Tokens to the application using React Context.
 *
 * Responsibilities
 * ----------------
 * • Build design tokens
 * • Provide design token context
 * • Wrap application components
 *
 * Does NOT:
 * - Modify design tokens
 * - Validate design tokens
 * - Render Playground UI
 *
 * =============================================================================
 */

import React, { PropsWithChildren, useMemo } from 'react';

import { DesignTokenContext } from './DesignTokenContext';

import { buildDesignTokens } from '../utils';

/**
 * Design Token Provider properties.
 */
export type DesignTokenProviderProps = PropsWithChildren;

/**
 * Provides Design Tokens to descendant components.
 */
export const DesignTokenProvider = ({ children }: DesignTokenProviderProps) => {
  /**
   * Build the design token collection once.
   */
  console.log('DesignTokenProvider Mounted');

  const designTokens = useMemo(() => buildDesignTokens(), []);

  return (
    <DesignTokenContext.Provider value={designTokens}>
      {children}
    </DesignTokenContext.Provider>
  );
};
