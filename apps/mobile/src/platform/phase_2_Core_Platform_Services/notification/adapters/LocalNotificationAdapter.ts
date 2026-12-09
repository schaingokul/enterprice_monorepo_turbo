
import notifee, {
  AndroidImportance,
  AndroidStyle,
  AuthorizationStatus,
} from 'react-native-notify-kit';

import {
  NotificationChannel,
} from '../contracts/NotificationChannel';

import type {
  NotificationRecord,
} from '../contracts/NotificationRecord';

import type {
  NotificationChannelAdapter,
} from '../contracts/NotificationChannelAdapter';

import { NotificationError } from '../errors/NotificationError';

export class LocalNotificationAdapter
  implements NotificationChannelAdapter
{
  public readonly channel = NotificationChannel.LOCAL;

  private readonly channelId = 'hrms_local_notifications';

  private initialized = false;

  public async initialize(): Promise<void> {
    try {
      await notifee.createChannel({
        id: this.channelId,
        name: 'HRMS Notifications',
        description: 'HRMS application notifications',
        importance: AndroidImportance.HIGH,
        sound: 'default',
        vibration: true,
      });

      this.initialized = true;
    } catch (error) {
      throw new NotificationError(
        'CHANNEL_INITIALIZATION_FAILED',
        'Failed to initialize local notification adapter.',
        error,
      );
    }
  }

  private normalizeFileUri(uri: string): string {
    if (/^[a-z][a-z0-9+.-]*:\/\//i.test(uri)) {
      return uri;
    }

    return `file://${uri.startsWith('/') ? '' : '/'}${uri}`;
  }

  public async deliver(
    notification: NotificationRecord,
  ): Promise<void> {
    if (!this.initialized) {
      throw new NotificationError(
        'NOT_INITIALIZED',
        'Local notification adapter is not initialized.',
      );
    }

    try {
      const permission = await notifee.requestPermission();

      const permissionGranted =
        permission.authorizationStatus ===
          AuthorizationStatus.AUTHORIZED ||
        permission.authorizationStatus ===
          AuthorizationStatus.PROVISIONAL;

      if (!permissionGranted) {
        throw new NotificationError(
          'CHANNEL_DELIVERY_FAILED',
          'Notification permission was not granted.',
        );
      }

      const data: Record<string, string> = {};

      if (notification.data) {
        Object.entries(notification.data).forEach(
          ([key, value]) => {
            if (value !== undefined && value !== null) {
              data[key] =
                typeof value === 'string'
                  ? value
                  : JSON.stringify(value);
            }
          },
        );
      }

      // Read the same property sent by DownloadNotificationTestScreen.
      const rawThumbnailUri = data.thumbnailUri;

      const hasThumbnail =
        typeof rawThumbnailUri === 'string' &&
        rawThumbnailUri.trim().length > 0;

      const thumbnailUri = hasThumbnail
        ? this.normalizeFileUri(rawThumbnailUri)
        : undefined;

      console.log('[Notification] Thumbnail debug:', {
        hasThumbnail,
        rawThumbnailUri,
        thumbnailUri,
        thumbnailType: data.thumbnailType,
      });

      await notifee.displayNotification({
        id: notification.id,
        title: notification.title,
        body: notification.body,

        data: {
          ...data,
          notificationId: notification.id,
          category: notification.category,
        },

        android: {
          channelId: this.channelId,
          importance: AndroidImportance.HIGH,
          smallIcon: 'ic_launcher',
          pressAction: {
            id: 'default',
          },

          ...(thumbnailUri && {
            style: {
              type: AndroidStyle.BIGPICTURE,
              picture: thumbnailUri,
              title: notification.title,
              summary: notification.body,
            },
          }),
        },

        ios: {
          foregroundPresentationOptions: {
            alert: true,
            badge: true,
            sound: true,
          },

          ...(thumbnailUri && {
            attachments: [
              {
                url: thumbnailUri,
                typeHint: 'public.jpeg',
                thumbnailHidden: false,
              },
            ],
          }),
        },
      });

      console.log(
        '[Notification] Delivered. Thumbnail included:',
        Boolean(thumbnailUri),
      );
    } catch (error) {
      if (error instanceof NotificationError) {
        throw error;
      }

      console.error(
        '[Notification] Delivery error:',
        error,
      );

      throw new NotificationError(
        'CHANNEL_DELIVERY_FAILED',
        'Failed to deliver local notification.',
        error,
      );
    }
  }

  public async dispose(): Promise<void> {
    this.initialized = false;
  }
}
