
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from 'react-native';

import {
  useLocationManager,
  reverseGeocodingService,
} from '../../../platform/phase_2_Core_Platform_Services/locationManager';

import type {
  AddressDetails,
} from '../../../platform/phase_2_Core_Platform_Services/locationManager';

interface LocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
  altitude: number;
  speed: number;
  heading: number;
  timestamp: number;
}

export default function LocationTestScreen() {
  const {
    location,
    permission,
    error,
    requestPermission,
    getPermissionStatus,
    getCurrentLocation,
    startTracking,
    stopTracking,
    isTracking,
  } = useLocationManager();

  const [currentLocation, setCurrentLocation] =
    useState<LocationData | null>(null);

  const [address, setAddress] =
    useState<AddressDetails | null>(null);

  const [loading, setLoading] = useState(false);
  const [addressLoading, setAddressLoading] = useState(false);

  const [addressError, setAddressError] = useState<string | null>(null);

  // Update local location whenever the native tracking event arrives.
  useEffect(() => {
    if (location) {
      setCurrentLocation(location);
     
    }
  }, [location]);

  // Request location permission.
  const handlePermission = async () => {
    try {
      setLoading(true);

      await requestPermission('whenInUse');
      await getPermissionStatus();
    } catch (e) {
      console.log('Permission error:', e);
    } finally {
      setLoading(false);
    }
  };

  // Get current location once.
  const handleGetLocation = async () => {
    try {
      setLoading(true);
      setAddress(null);
      setAddressError(null);

      const result = await getCurrentLocation();

      setCurrentLocation(result);

      console.log('Current location:', result);
    } catch (e) {
      console.log('Location error:', e);
    } finally {
      setLoading(false);
    }
  };

  // Convert latitude and longitude into a readable address.
  const handleGetAddress = async () => {
  if (!currentLocation) {
    setAddressError('Please get your current location first.');
    return;
  }

  try {
    setAddressLoading(true);
    setAddressError(null);
    setAddress(null);

    const result = await reverseGeocodingService.getAddress(
      currentLocation.latitude,
      currentLocation.longitude,
    );

    setAddress(result);

    console.log('Address details:', result);
  } catch (e) {
    const message =
      e instanceof Error
        ? e.message
        : 'Unable to retrieve address.';

    setAddressError(message);

    console.log('Address lookup error:', e);
  } finally {
    setAddressLoading(false);
  }
};

  // Start or stop continuous tracking.
  const handleTracking = async () => {
    try {
      if (isTracking) {
        await stopTracking();
        console.log('Location tracking stopped');
      } else {
        await startTracking({
          accuracy: 'high',
          distanceFilter: 10,
          backgroundUpdates: false,
          activityType: 'fitness',
        });

        console.log('Location tracking started');
      }
    } catch (e) {
      console.log('Tracking error:', e);
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
    >
      <Text style={styles.title}>
        Location Manager Test
      </Text>

      {/* Permission */}
      <View style={styles.statusCard}>
        <Text style={styles.label}>Permission Status</Text>

        <Text style={styles.value}>
          {permission?.status ?? 'Unknown'}
        </Text>
      </View>

      {/* Permission Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={handlePermission}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          Request Permission
        </Text>
      </TouchableOpacity>

      {/* Get Current Location */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleGetLocation}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          Get Current Location
        </Text>
      </TouchableOpacity>

      {/* Start / Stop Tracking */}
      <TouchableOpacity
        style={[
          styles.button,
          isTracking && styles.stopButton,
        ]}
        onPress={handleTracking}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {isTracking ? 'Stop Tracking' : 'Start Tracking'}
        </Text>
      </TouchableOpacity>

      {isTracking && (
        <Text style={styles.trackingText}>
          ● Location tracking is active
        </Text>
      )}

      {/* Loading */}
      {loading && (
        <ActivityIndicator
          size="large"
          color="#2563EB"
        />
      )}

      {/* Coordinates */}
      {currentLocation && (
        <View style={styles.result}>
          <Text style={styles.sectionTitle}>
            GPS Coordinates
          </Text>

          <Text style={styles.detail}>
            Latitude: {currentLocation.latitude}
          </Text>

          <Text style={styles.detail}>
            Longitude: {currentLocation.longitude}
          </Text>

          <Text style={styles.detail}>
            Accuracy: {currentLocation.accuracy} m
          </Text>

          <Text style={styles.detail}>
            Altitude: {currentLocation.altitude} m
          </Text>

          <Text style={styles.detail}>
            Speed: {currentLocation.speed}
          </Text>

          <Text style={styles.detail}>
            Heading: {currentLocation.heading}
          </Text>
        </View>
      )}

      {/* Get Address Button */}
      <TouchableOpacity
        style={[
          styles.button,
          styles.addressButton,
          (!currentLocation || addressLoading) &&
            styles.disabledButton,
        ]}
        onPress={handleGetAddress}
        disabled={!currentLocation || addressLoading}
      >
        {addressLoading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>
            Get Actual Address
          </Text>
        )}
      </TouchableOpacity>

      {/* Address Loading */}
      {addressLoading && (
        <Text style={styles.loadingText}>
          Converting coordinates into address...
        </Text>
      )}

      {/* Address Error */}
      {addressError && (
        <Text style={styles.error}>
          {addressError}
        </Text>
      )}

      {/* Address Details */}
      {address && (
        <View style={styles.addressCard}>
          <Text style={styles.sectionTitle}>
            Actual Address Details
          </Text>

          <AddressRow
            label="Street"
            value={address.road}
          />

          <AddressRow
            label="Neighbourhood"
            value={address.neighbourhood}
          />

          <AddressRow
            label="Area / Suburb"
            value={address.suburb}
          />

          <AddressRow
            label="City"
            value={address.city}
          />

          <AddressRow
            label="District"
            value={address.district}
          />

          <AddressRow
            label="State"
            value={address.state}
          />

          <AddressRow
            label="PIN Code"
            value={address.postcode}
          />

          <AddressRow
            label="Country"
            value={address.country}
          />

          <View style={styles.divider} />

          <Text style={styles.label}>
            Complete Address
          </Text>

          <Text style={styles.fullAddress}>
            {address.displayName}
          </Text>
        </View>
      )}

      {/* Native Location Manager Error */}
      {error && (
        <Text style={styles.error}>
          {error}
        </Text>
      )}
    </ScrollView>
  );
}

// Reusable address row.
interface AddressRowProps {
  label: string;
  value?: string;
}

function AddressRow({
  label,
  value,
}: AddressRowProps) {
  return (
    <View style={styles.addressRow}>
      <Text style={styles.addressLabel}>
        {label}
      </Text>

      <Text style={styles.addressValue}>
        {value || 'Not available'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  container: {
    padding: 24,
    paddingBottom: 40,
    gap: 16,
  },

  title: {
    fontSize: 23,
    fontWeight: '700',
    color: '#111827',
  },

  statusCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    gap: 5,
  },

  label: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },

  value: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '700',
  },

  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  stopButton: {
    backgroundColor: '#DC2626',
  },

  addressButton: {
    backgroundColor: '#059669',
  },

  disabledButton: {
    opacity: 0.5,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 15,
  },

  trackingText: {
    color: '#059669',
    fontWeight: '600',
  },

  result: {
    padding: 16,
    backgroundColor: '#E8F2FF',
    borderRadius: 12,
    gap: 8,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },

  detail: {
    fontSize: 14,
    color: '#334155',
  },

  addressCard: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 12,
  },

  addressRow: {
    gap: 4,
  },

  addressLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },

  addressValue: {
    fontSize: 14,
    color: '#1E293B',
  },

  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 4,
  },

  fullAddress: {
    fontSize: 14,
    color: '#0F172A',
    lineHeight: 22,
  },

  loadingText: {
    color: '#64748B',
    textAlign: 'center',
  },

  error: {
    color: '#DC2626',
    fontSize: 13,
  },
});
