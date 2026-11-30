import { Platform } from 'react-native';

import { PlatformType } from '../types/platform.types';

export const getPlatform = (): PlatformType => {
  return Platform.OS as PlatformType;
};
