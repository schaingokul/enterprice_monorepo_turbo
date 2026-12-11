export interface LocationCoordinates {
  latitude: number;
  longitude: number;
  accuracy: number;
  altitude: number;
  altitudeAccuracy: number | null;
  heading: number;
  speed: number;
  timestamp: number;
}

export interface LocationError {
  code: string;
  message: string;
}

export interface LocationTrackingOptions {
  distanceFilter?: number;
  interval?: number;
}

export type LocationListener = (
  location: LocationCoordinates,
) => void;

export type LocationErrorListener = (
  error: LocationError,
) => void;