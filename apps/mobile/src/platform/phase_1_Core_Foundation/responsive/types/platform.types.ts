import { PLATFORM } from '../constants/responsive.constants';

export type PlatformType = (typeof PLATFORM)[keyof typeof PLATFORM];

export interface PlatformInfo {
  platform: PlatformType;

  isAndroid: boolean;
  isIOS: boolean;
  isWeb: boolean;
}
