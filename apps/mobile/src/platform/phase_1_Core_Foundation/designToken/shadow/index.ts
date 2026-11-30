/**
 * =============================================================================
 * Shadow Engine
 * =============================================================================
 *
 * Purpose
 * -------
 * Public entry point for the Shadow Engine.
 *
 * Responsibilities
 * ----------------
 * • Export shadow tokens
 * • Export shadow types
 *
 * Does NOT
 * ----------
 * • Define shadow values
 * • Perform calculations
 * • Contain business logic
 *
 * Rules
 * -----
 * • Export only
 * • Keep imports centralized
 *
 * Example
 * -------
 * import { Shadow } from '@/platform/designTokenEngine/shadow';
 *
 * =============================================================================
 */

export * from './shadow';
export * from './elevation';
export * from './shadowTokens';
