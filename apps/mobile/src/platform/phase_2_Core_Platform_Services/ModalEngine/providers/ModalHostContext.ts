/**
 * =============================================================================
 * Modal Host Context
 * =============================================================================
 *
 * Purpose
 * -------
 * Creates the Modal Context used by the application.
 *
 * Responsibilities
 * ----------------
 * • Create Modal Context
 * • Share the Modal Engine instance
 * • Define the context type
 *
 * Does NOT:
 * - Create Modal Engine
 * - Register modal components
 * - Render modal UI
 *
 * =============================================================================
 */

import { createContext } from 'react';

import type { IModalEngine } from '../contracts';

/**
 * Modal Host Context.
 */
export const ModalHostContext = createContext<IModalEngine | null>(null);

ModalHostContext.displayName = 'ModalHostContext';