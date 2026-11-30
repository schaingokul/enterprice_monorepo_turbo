/**
 * =============================================================================
 * Responsive Engine Types
 * =============================================================================
 *
 * Combines all responsive contracts into one public interface.
 *
 * This file should NOT redefine DeviceType, Orientation, or BreakpointName.
 * =============================================================================
 */

import { DeviceInfo } from './device.types';
import { ScreenInfo } from './screen.types';
import { AccessibilityInfo } from './accessibility.types';

export interface ResponsiveInfo
  extends DeviceInfo,
    ScreenInfo,
    AccessibilityInfo {}
