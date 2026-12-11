
import NativeLocationManager, {
  type LocationPermissionLevel,
  type LocationPermissionResult,
  type LocationData,
  type LocationOptions,
} from './native/specs/NativeLocationManager';

export const LocationManager = {
  requestPermission(
    level: LocationPermissionLevel,
  ): Promise<LocationPermissionResult> {
    return NativeLocationManager.requestPermission(level);
  },

  getPermissionStatus(): Promise<LocationPermissionResult> {
    return NativeLocationManager.getPermissionStatus();
  },

  getCurrentLocation(): Promise<LocationData> {
    return NativeLocationManager.getCurrentLocation();
  },

  startTracking(options: LocationOptions): Promise<boolean> {
    return NativeLocationManager.startTracking(options);
  },

  stopTracking(): Promise<boolean> {
    return NativeLocationManager.stopTracking();
  },

  onLocationUpdate(
    listener: (location: LocationData) => void,
  ) {
    return NativeLocationManager.onLocationUpdate(listener);
  },

  onLocationError(
    listener: (error: string) => void,
  ) {
    return NativeLocationManager.onLocationError(listener);
  },

  onPermissionChange(
    listener: (permission: LocationPermissionResult) => void,
  ) {
    return NativeLocationManager.onPermissionChange(listener);
  },
};
