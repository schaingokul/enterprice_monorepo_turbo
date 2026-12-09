
import React, { useEffect, useRef } from 'react';
import { Alert } from 'react-native';

import notifee, {
  EventType,
} from 'react-native-notify-kit';

import {
  openDownloadedFile,
} from '../services/openDownloadedFile';

const NotificationPressHandler: React.FC = () => {
  const isOpening = useRef(false);

  useEffect(() => {
    const unsubscribe = notifee.onForegroundEvent(
      async ({ type, detail }) => {
        if (type !== EventType.PRESS) {
          return;
        }

        const data = detail.notification?.data;

        if (data?.event !== 'DOWNLOAD_COMPLETED') {
          return;
        }

        if (isOpening.current) {
          return;
        }

        isOpening.current = true;

        try {
          await openDownloadedFile(
            data.filePath,
            data.mimeType,
          );
        } catch (error) {
          console.error(
            '[Notification] Cannot open downloaded file:',
            error,
          );

          Alert.alert(
            'Unable to Open File',
            error instanceof Error
              ? error.message
              : 'Could not open the downloaded file.',
          );
        } finally {
          isOpening.current = false;
        }
      },
    );

    return unsubscribe;
  }, []);

  return null;
};

export default NotificationPressHandler;
