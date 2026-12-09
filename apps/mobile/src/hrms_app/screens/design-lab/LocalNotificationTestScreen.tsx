// use this cmd for installing pnpm --filter smart_hrms_app add react-native-notify-kit@10.10.3
import React, { useState } from 'react';

import {
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LocalNotificationService } from '../../../platform/phase_2_Core_Platform_Services/notification/services/LocalNotificationService';

const localNotificationService = new LocalNotificationService();

export default function LocalNotificationTestScreen() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleInitialize = async () => {
    try {
      setLoading(true);
      setMessage('');

      const granted =
        await localNotificationService.initialize();

      setMessage(
        granted
          ? 'Notification permission granted.'
          : 'Notification permission denied.',
      );
    } catch (error) {
      console.error(error);
      setMessage('Unable to initialize notifications.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendNotification = async () => {
    try {
      setLoading(true);
      setMessage('');

      await localNotificationService.showNotification(
        'Local Notification Test',
        'Congratulations! Your native local notification is working.',
      );

      setMessage('Local notification displayed successfully.');
    } catch (error) {
      console.error(error);
      setMessage('Unable to display local notification.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        backgroundColor="#F4F7FC"
        barStyle="dark-content"
      />

      <View style={styles.container}>
        <Text style={styles.title}>
          Local Notification Test
        </Text>

        <Text style={styles.description}>
          Test native notifications on your device.
        </Text>

        <TouchableOpacity
          style={styles.permissionButton}
          onPress={handleInitialize}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            Request Notification Permission
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.sendButton}
          onPress={handleSendNotification}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>
              Send Local Notification
            </Text>
          )}
        </TouchableOpacity>

        {message !== '' && (
          <Text style={styles.message}>
            {message}
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },

  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#102A56',
  },

  description: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
    marginBottom: 28,
  },

  permissionButton: {
    backgroundColor: '#438CE8',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 14,
  },

  sendButton: {
    backgroundColor: '#1769D2',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  message: {
    marginTop: 20,
    fontSize: 14,
    color: '#244F76',
    textAlign: 'center',
  },
});
