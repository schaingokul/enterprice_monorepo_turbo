/**
 * =============================================================================
 * Design Token Context
 * =============================================================================
 *
 * Purpose
 * -------
 * Creates the Design Token Context used by the Design Token Engine.
 *
 * Responsibilities
 * ----------------
 * • Create Design Token Context
 * • Provide shared token data
 * • Define context type
 *
 * Does NOT:
 * - Build design tokens
 * - Modify token values
 * - Render UI
 *
 * =============================================================================
 */

import { createContext } from 'react';

import type { DesignTokens } from '../types';

/**
 * Design Token Context.
 */
export const DesignTokenContext = createContext<DesignTokens | null>(null);

DesignTokenContext.displayName = 'DesignTokenContext';
