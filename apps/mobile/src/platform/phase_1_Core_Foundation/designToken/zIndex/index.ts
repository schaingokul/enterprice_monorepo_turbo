/**
 * =============================================================================
 * ZIndex Engine
 * =============================================================================
 *
 * Purpose
 * -------
 * Public entry point for ZIndex tokens.
 *
 * Responsibilities
 * ----------------
 * • Export z-index tokens
 * • Export z-index types
 *
 * Does NOT
 * ----------
 * • Define stacking values
 * • Control rendering
 * • Handle component behavior
 *
 * Rules
 * -----
 * • Export only
 * • Keep imports centralized
 *
 * Example
 * -------
 * import {
 *   ZIndex,
 * } from '@/platform/designTokenEngine/zIndex';
 *
 * =============================================================================
 */

export * from './zIndex';
