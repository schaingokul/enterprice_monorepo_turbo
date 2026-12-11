
import type { TurboModule } from 'react-native';

import {
  TurboModuleRegistry,
  CodegenTypes,
} from 'react-native';

export type LocationPermissionStatus =
  | 'notDetermined'
  | 'restricted'
  | 'denied'
  | 'whenInUse'
  | 'always';

export type LocationPermissionLevel =
  | 'whenInUse'
  | 'always';

export type LocationPermissionResult = {
  status: LocationPermissionStatus;
  canRequestAgain: boolean;
};

export type LocationData = {
  latitude: number;
  longitude: number;
  accuracy: number;
  altitude: number;
  speed: number;
  heading: number;
  timestamp: number;
};

export type LocationOptions = {
  accuracy: string;
  distanceFilter: number;
  backgroundUpdates: boolean;
  activityType: string;
};

export interface Spec extends TurboModule {
  requestPermission(
    level: LocationPermissionLevel
  ): Promise<LocationPermissionResult>;

  getPermissionStatus(): Promise<LocationPermissionResult>;

  getCurrentLocation(): Promise<LocationData>;

  startTracking(options: LocationOptions): Promise<boolean>;

  stopTracking(): Promise<boolean>;

  readonly onLocationUpdate: CodegenTypes.EventEmitter<LocationData>;

  readonly onLocationError: CodegenTypes.EventEmitter<string>;

  readonly onPermissionChange:
    CodegenTypes.EventEmitter<LocationPermissionResult>;
}

export default TurboModuleRegistry.getEnforcing<Spec>(
  'NativeLocationManager',
);
