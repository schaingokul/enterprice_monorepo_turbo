// export {
//   default as NativeLocationManager,
// } from './native/specs/NativeLocationManager';

export {
  LocationManagerProvider,
  useLocationManagerContext,
} from './LocationManagerProvider';

export { LocationManager } from './LocationManager';

export { useLocationManager } from './useLocationManager';

export type {
  LocationPermissionStatus,
  LocationPermissionLevel,
  LocationPermissionResult,
  LocationData,
  LocationOptions,
} from './native/specs/NativeLocationManager';

// Reverse Geocoding
export {
  ReverseGeocodingService,
} from './services/ReverseGeocodingService';

export type {
  AddressDetails,
  Coordinates,
  ReverseGeocodingProvider,
} from './services/ReverseGeocodingService';

export {
  reverseGeocodingService,
} from './services/serviceInstance';