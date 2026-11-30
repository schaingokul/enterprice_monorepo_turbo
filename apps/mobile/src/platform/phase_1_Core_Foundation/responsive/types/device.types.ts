import { DEVICE } from '../constants/responsive.constants';

export type DeviceType = (typeof DEVICE)[keyof typeof DEVICE];

export type BreakpointName = DeviceType;

export interface DeviceInfo {
  device: DeviceType;

  breakpoint: BreakpointName;

  isMobile: boolean;

  isTablet: boolean;

  isDesktop: boolean;
}
