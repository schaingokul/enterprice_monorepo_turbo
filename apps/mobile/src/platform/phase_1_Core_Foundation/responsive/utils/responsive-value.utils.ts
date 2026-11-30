import { DeviceType } from '../types/device.types';

interface ResponsiveValue<T> {
  mobile: T;

  tablet: T;

  desktop: T;
}

export const responsiveValue = <T>(
  value: ResponsiveValue<T>,

  device: DeviceType,
): T => {
  return value[device];
};
