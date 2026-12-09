
import type {
  NotificationChannel,
} from './NotificationChannel';

import type {
  NotificationRecord,
} from './NotificationRecord';

export interface NotificationChannelAdapter {
  readonly channel: NotificationChannel;

  initialize(): Promise<void>;

  deliver(
    notification: NotificationRecord,
  ): Promise<void>;

  dispose(): Promise<void>;
}
