import type { NotificationRecord } from './NotificationRecord';
import type {
  NotificationInboxQuery,
  NotificationInboxScope,
} from './NotificationInboxQuery';

export interface NotificationRepository {
  save(
    scope: NotificationInboxScope,
    notification: NotificationRecord,
  ): Promise<void>;

  findById(
    scope: NotificationInboxScope,
    notificationId: string,
  ): Promise<NotificationRecord | null>;

  list(
    scope: NotificationInboxScope,
    query?: NotificationInboxQuery,
  ): Promise<NotificationRecord[]>;

  countUnread(
    scope: NotificationInboxScope,
  ): Promise<number>;

  markRead(
    scope: NotificationInboxScope,
    notificationId: string,
    readAt: number,
  ): Promise<boolean>;

  markAllRead(
    scope: NotificationInboxScope,
    readAt: number,
  ): Promise<number>;

  archive(
    scope: NotificationInboxScope,
    notificationId: string,
  ): Promise<boolean>;

  delete(
    scope: NotificationInboxScope,
    notificationId: string,
  ): Promise<boolean>;
}