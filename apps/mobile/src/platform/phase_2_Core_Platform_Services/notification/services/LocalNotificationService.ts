import notifee, {
  AndroidImportance,
  AuthorizationStatus,
} from 'react-native-notify-kit';

export class LocalNotificationService {
  private static readonly CHANNEL_ID = 'general_notifications';

  /**
   * Request notification permission and create Android channel.
   */
  public async initialize(): Promise<boolean> {
    const settings = await notifee.requestPermission();

    const permissionGranted =
      settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED;

    if (!permissionGranted) {
      console.warn('[LocalNotification] Permission denied');
      return false;
    }

    await notifee.createChannel({
      id: LocalNotificationService.CHANNEL_ID,
      name: 'General Notifications',
      importance: AndroidImportance.HIGH,
      sound: 'default',
      vibration: true,
    });

    console.log('[LocalNotification] Initialized');

    return true;
  }

  /**
   * Display a native local notification.
   */
  public async showNotification(
    title: string,
    body: string,
  ): Promise<string> {
    const settings = await notifee.getNotificationSettings();

    if (
      settings.authorizationStatus !== AuthorizationStatus.AUTHORIZED &&
      settings.authorizationStatus !== AuthorizationStatus.PROVISIONAL
    ) {
      throw new Error('Notification permission is not granted.');
    }

    return notifee.displayNotification({
      title,
      body,
      android: {
        channelId: LocalNotificationService.CHANNEL_ID,
        smallIcon: 'ic_launcher',
        pressAction: {
          id: 'default',
        },
      },
      ios: {
        foregroundPresentationOptions: {
          alert: true,
          badge: true,
          sound: true,
        },
      },
    });
  }
}
