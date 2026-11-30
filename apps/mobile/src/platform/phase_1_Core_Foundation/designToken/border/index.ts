/**
 * =============================================================================
 * Border Engine
 * =============================================================================
 *
 * Purpose
 * -------
 * Public entry point for Border tokens.
 *
 * Responsibilities
 * ----------------
 * • Export border width tokens
 * • Export border style tokens
 * • Export related types
 *
 * Does NOT
 * ----------
 * • Define border values
 * • Contain business logic
 * • Perform calculations
 *
 * Rules
 * -----
 * • Export only
 * • Centralize imports
 *
 * Example
 * -------
 * import {
 *   BorderWidth,
 *   BorderStyle,
 * } from '@/platform/designTokenEngine/border';
 *
 * =============================================================================
 */

export * from './width';
export * from './style';
export * from './border';
