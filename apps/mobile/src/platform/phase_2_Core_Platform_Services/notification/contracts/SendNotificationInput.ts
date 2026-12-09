import type { NotificationChannel } from './NotificationChannel';
import type { NotificationRequest } from './NotificationRequest';

export type SendNotificationInput = Omit<
  NotificationRequest,
  'id' | 'channels'
> & {
  id?: string;
  channels: NotificationChannel[];
};