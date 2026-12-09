/**
 * @format
 */

if (__DEV__) {
  require('./ReactotronConfig');
}

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';


import notifee, {
  EventType,
} from 'react-native-notify-kit';

import {
  openDownloadedFile,
} from './src/platform/phase_2_Core_Platform_Services/notification/services/openDownloadedFile';

// Register background notification handler before AppRegistry.
notifee.onBackgroundEvent(
  async ({ type, detail }) => {
    if (type !== EventType.PRESS) {
      return;
    }

    const data = detail.notification?.data;

    if (data?.event !== 'DOWNLOAD_COMPLETED') {
      return;
    }

    try {
      await openDownloadedFile(
        data.filePath,
        data.mimeType,
      );
    } catch (error) {
      console.error(
        '[Notification] Background file opening failed:',
        error,
      );
    }
  },
);


AppRegistry.registerComponent(appName, () => App);
