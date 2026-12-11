
import { useCallback, useEffect, useState } from 'react';

import { LocationManager } from './LocationManager';

import type {
  LocationData,
  LocationPermissionLevel,
  LocationPermissionResult,
  LocationOptions,
} from './native/specs/NativeLocationManager';

export function useLocationManager() {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [permission, setPermission] =
    useState<LocationPermissionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isTracking, setIsTracking] = useState(false);

  useEffect(() => {
    const locationSubscription =
      LocationManager.onLocationUpdate(setLocation);

    const errorSubscription =
      LocationManager.onLocationError(setError);

    const permissionSubscription =
      LocationManager.onPermissionChange(setPermission);

    return () => {
      locationSubscription.remove();
      errorSubscription.remove();
      permissionSubscription.remove();
    };
  }, []);

  const requestPermission = useCallback(
    async (level: LocationPermissionLevel) => {
      const result = await LocationManager.requestPermission(level);
      setPermission(result);
      return result;
    },
    [],
  );

  const getPermissionStatus = useCallback(async () => {
    const result = await LocationManager.getPermissionStatus();
    setPermission(result);
    return result;
  }, []);

  const getCurrentLocation = useCallback(async () => {
    setError(null);

    try {
      const result = await LocationManager.getCurrentLocation();
      setLocation(result);
      return result;
    } catch (cause) {
      const message =
        cause instanceof Error ? cause.message : String(cause);

      setError(message);
      throw cause;
    }
  }, []);

  const startTracking = useCallback(
    async (options: LocationOptions) => {
      setError(null);

      const started = await LocationManager.startTracking(options);
      setIsTracking(started);

      return started;
    },
    [],
  );

  const stopTracking = useCallback(async () => {
    const stopped = await LocationManager.stopTracking();
    setIsTracking(false);

    return stopped;
  }, []);

  return {
    location,
    permission,
    error,
    isTracking,
    requestPermission,
    getPermissionStatus,
    getCurrentLocation,
    startTracking,
    stopTracking,
  };
}
