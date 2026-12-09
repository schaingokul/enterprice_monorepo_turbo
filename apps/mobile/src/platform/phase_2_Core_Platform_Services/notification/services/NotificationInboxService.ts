import type { NotificationRecord } from '../contracts/NotificationRecord';

import type {
  NotificationInboxQuery,
  NotificationInboxScope,
} from '../contracts/NotificationInboxQuery';

import type {
  NotificationRepository,
} from '../contracts/NotificationRepository';

import {
  NotificationError,
} from '../errors/NotificationError';

export class NotificationInboxService {
  constructor(
    private readonly repository: NotificationRepository,
  ) {}

  /**
   * Persist an incoming notification in the inbox.
   */
  public async receive(
    scope: NotificationInboxScope,
    notification: NotificationRecord,
  ): Promise<void> {
    this.validateScope(scope);
    this.validateNotification(notification);

    try {
      await this.repository.save(scope, {
        ...notification,
        readAt: notification.readAt ?? null,
      });
    } catch (error) {
      throw new NotificationError(
        'REPOSITORY_OPERATION_FAILED',
        'Unable to save notification to the inbox.',
        error,
      );
    }
  }

  /**
   * Retrieve inbox notifications.
   */
  public async getNotifications(
    scope: NotificationInboxScope,
    query?: NotificationInboxQuery,
  ): Promise<NotificationRecord[]> {
    this.validateScope(scope);

    this.validateQuery(query);

    try {
      return await this.repository.list(scope, query);
    } catch (error) {
      throw new NotificationError(
        'REPOSITORY_OPERATION_FAILED',
        'Unable to retrieve inbox notifications.',
        error,
      );
    }
  }

  /**
   * Retrieve one notification.
   */
  public async getNotification(
    scope: NotificationInboxScope,
    notificationId: string,
  ): Promise<NotificationRecord | null> {
    this.validateScope(scope);
    this.validateId(notificationId);

    try {
      return await this.repository.findById(
        scope,
        notificationId,
      );
    } catch (error) {
      throw new NotificationError(
        'REPOSITORY_OPERATION_FAILED',
        'Unable to retrieve notification.',
        error,
      );
    }
  }

  /**
   * Get unread notification count.
   */
  public async getUnreadCount(
    scope: NotificationInboxScope,
  ): Promise<number> {
    this.validateScope(scope);

    try {
      return await this.repository.countUnread(scope);
    } catch (error) {
      throw new NotificationError(
        'REPOSITORY_OPERATION_FAILED',
        'Unable to retrieve unread notification count.',
        error,
      );
    }
  }

  /**
   * Mark one notification as read.
   */
  public async markAsRead(
    scope: NotificationInboxScope,
    notificationId: string,
  ): Promise<boolean> {
    this.validateScope(scope);
    this.validateId(notificationId);

    try {
      return await this.repository.markRead(
        scope,
        notificationId,
        Date.now(),
      );
    } catch (error) {
      throw new NotificationError(
        'REPOSITORY_OPERATION_FAILED',
        'Unable to mark notification as read.',
        error,
      );
    }
  }

  /**
   * Mark all notifications as read.
   */
  public async markAllAsRead(
    scope: NotificationInboxScope,
  ): Promise<number> {
    this.validateScope(scope);

    try {
      return await this.repository.markAllRead(
        scope,
        Date.now(),
      );
    } catch (error) {
      throw new NotificationError(
        'REPOSITORY_OPERATION_FAILED',
        'Unable to mark all notifications as read.',
        error,
      );
    }
  }

  /**
   * Archive one notification.
   */
  public async archive(
    scope: NotificationInboxScope,
    notificationId: string,
  ): Promise<boolean> {
    this.validateScope(scope);
    this.validateId(notificationId);

    try {
      return await this.repository.archive(
        scope,
        notificationId,
      );
    } catch (error) {
      throw new NotificationError(
        'REPOSITORY_OPERATION_FAILED',
        'Unable to archive notification.',
        error,
      );
    }
  }

  /**
   * Permanently delete one notification.
   */
  public async delete(
    scope: NotificationInboxScope,
    notificationId: string,
  ): Promise<boolean> {
    this.validateScope(scope);
    this.validateId(notificationId);

    try {
      return await this.repository.delete(
        scope,
        notificationId,
      );
    } catch (error) {
      throw new NotificationError(
        'REPOSITORY_OPERATION_FAILED',
        'Unable to delete notification.',
        error,
      );
    }
  }

  private validateScope(
    scope: NotificationInboxScope,
  ): void {
    if (!scope.userId?.trim()) {
      throw new NotificationError(
        'INVALID_CONFIGURATION',
        'A user ID is required for inbox operations.',
      );
    }

    if (
      scope.tenantId !== undefined &&
      !scope.tenantId.trim()
    ) {
      throw new NotificationError(
        'INVALID_CONFIGURATION',
        'Tenant ID cannot be empty.',
      );
    }
  }

  private validateId(id: string): void {
    if (!id?.trim()) {
      throw new NotificationError(
        'INVALID_CONFIGURATION',
        'Notification ID is required.',
      );
    }
  }

  private validateNotification(
    notification: NotificationRecord,
  ): void {
    this.validateId(notification.id);

    if (!notification.title?.trim()) {
      throw new NotificationError(
        'INVALID_CONFIGURATION',
        'Notification title is required.',
      );
    }
  }

  private validateQuery(
    query?: NotificationInboxQuery,
  ): void {
    if (!query) {
      return;
    }

    if (
      query.limit !== undefined &&
      (!Number.isInteger(query.limit) ||
        query.limit <= 0)
    ) {
      throw new NotificationError(
        'INVALID_CONFIGURATION',
        'Notification query limit must be a positive integer.',
      );
    }

    if (
      query.offset !== undefined &&
      (!Number.isInteger(query.offset) ||
        query.offset < 0)
    ) {
      throw new NotificationError(
        'INVALID_CONFIGURATION',
        'Notification query offset cannot be negative.',
      );
    }

    if (
      query.fromDate !== undefined &&
      query.toDate !== undefined &&
      query.fromDate > query.toDate
    ) {
      throw new NotificationError(
        'INVALID_CONFIGURATION',
        'Notification query date range is invalid.',
      );
    }
  }
}