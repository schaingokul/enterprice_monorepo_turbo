
import React, {
  createContext,
  PropsWithChildren,
  useContext,
} from 'react';

import { useLocationManager } from './useLocationManager';

import type {
  LocationData,
  LocationPermissionLevel,
  LocationPermissionResult,
  LocationOptions,
} from './native/specs/NativeLocationManager';

type LocationManagerContextValue = {
  location: LocationData | null;
  permission: LocationPermissionResult | null;
  error: string | null;
  isTracking: boolean;

  requestPermission: (
    level: LocationPermissionLevel,
  ) => Promise<LocationPermissionResult>;

  getPermissionStatus: () => Promise<LocationPermissionResult>;

  getCurrentLocation: () => Promise<LocationData>;

  startTracking: (
    options: LocationOptions,
  ) => Promise<boolean>;

  stopTracking: () => Promise<boolean>;
};

const LocationManagerContext =
  createContext<LocationManagerContextValue | null>(null);

export function LocationManagerProvider({
  children,
}: PropsWithChildren) {
  const locationManager = useLocationManager();

  return (
    <LocationManagerContext.Provider value={locationManager}>
      {children}
    </LocationManagerContext.Provider>
  );
}

export function useLocationManagerContext() {
  const context = useContext(LocationManagerContext);

  if (!context) {
    throw new Error(
      'useLocationManagerContext must be used within LocationManagerProvider.',
    );
  }

  return context;
}
