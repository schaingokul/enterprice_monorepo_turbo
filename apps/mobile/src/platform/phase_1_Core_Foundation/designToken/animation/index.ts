/**
 * =============================================================================
 * Animation Engine
 * =============================================================================
 *
 * Purpose
 * -------
 * Public entry point for Animation tokens.
 *
 * Responsibilities
 * ----------------
 * • Export animation duration tokens
 * • Export easing tokens
 * • Export animation related types
 *
 * Does NOT
 * ----------
 * • Define animation values
 * • Execute animations
 * • Manage component state
 *
 * Rules
 * -----
 * • Export only
 * • Keep imports centralized
 *
 * Example
 * -------
 * import {
 *   Duration,
 *   Easing,
 * } from '@/platform/designTokenEngine/animation';
 *
 * =============================================================================
 */

export * from './duration';

export * from './easing';

export * from './animation';
