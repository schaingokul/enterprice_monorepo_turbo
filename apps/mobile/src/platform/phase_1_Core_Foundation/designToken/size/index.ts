/**
 * =============================================================================
 * Size Engine
 * =============================================================================
 *
 * Purpose
 * -------
 * Public entry point for all size-related design tokens.
 *
 * Responsibilities
 * ----------------
 * • Export icon size tokens
 * • Export component size tokens
 * • Export image size tokens
 * • Export avatar size tokens
 * • Export associated types
 *
 * Does NOT
 * ----------
 * • Define token values
 * • Contain business logic
 * • Perform calculations
 *
 * Rules
 * -----
 * • Export only
 * • Keep imports centralized
 *
 * Example
 * -------
 * import {
 *   IconSize,
 *   ComponentSize,
 *   AvatarSize,
 *   ImageSize,
 * } from '@/platform/designTokenEngine/size';
 *
 * =============================================================================
 */

export * from './icon';

export * from './component';

export * from './image';

export * from './avatar';

export * from './size';
