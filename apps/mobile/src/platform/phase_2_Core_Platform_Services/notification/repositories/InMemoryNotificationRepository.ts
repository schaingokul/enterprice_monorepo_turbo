
import type {
  NotificationInboxScope,
  NotificationInboxQuery,
} from '../contracts/NotificationInboxQuery';

import type {
  NotificationRecord,
} from '../contracts/NotificationRecord';

import type {
  NotificationRepository,
} from '../contracts/NotificationRepository';

import {
  NotificationStatus,
} from '../models/NotificationStatus';

export class InMemoryNotificationRepository
  implements NotificationRepository
{
  /**
   * User/tenant-specific notification collections.
   *
   * scopeKey -> notificationId -> NotificationRecord
   */
  private readonly records = new Map<
    string,
    Map<string, NotificationRecord>
  >();

  /**
   * Archived notification IDs maintained separately.
   *
   * scopeKey -> Set<notificationId>
   */
  private readonly archived = new Map<
    string,
    Set<string>
  >();

  // =====================================================
  // SCOPE MANAGEMENT
  // =====================================================

  private getScopeKey(
    scope: NotificationInboxScope,
  ): string {
    if (!scope.userId?.trim()) {
      throw new Error(
        'Notification userId is required.',
      );
    }

    return JSON.stringify([
      scope.tenantId ?? null,
      scope.userId,
    ]);
  }

  private getCollection(
    scope: NotificationInboxScope,
  ): Map<string, NotificationRecord> {
    const key = this.getScopeKey(scope);

    let collection = this.records.get(key);

    if (!collection) {
      collection = new Map<
        string,
        NotificationRecord
      >();

      this.records.set(key, collection);
    }

    return collection;
  }

  private getArchivedIds(
    scope: NotificationInboxScope,
  ): Set<string> {
    const key = this.getScopeKey(scope);

    let archivedIds = this.archived.get(key);

    if (!archivedIds) {
      archivedIds = new Set<string>();

      this.archived.set(key, archivedIds);
    }

    return archivedIds;
  }

  // =====================================================
  // RECORD CLONING
  // =====================================================

  private clone(
    record: NotificationRecord,
  ): NotificationRecord {
    return {
      ...record,
      ...(record.data
        ? {
            data: { ...record.data },
          }
        : {}),
    };
  }

  // =====================================================
  // SAVE
  // =====================================================

  public async save(
    scope: NotificationInboxScope,
    notification: NotificationRecord,
  ): Promise<void> {
    const collection = this.getCollection(scope);

    if (!notification.id?.trim()) {
      throw new Error(
        'Notification ID is required.',
      );
    }

    if (
      notification.userId &&
      notification.userId !== scope.userId
    ) {
      throw new Error(
        'Notification user does not match inbox scope.',
      );
    }

    if (
      notification.tenantId &&
      notification.tenantId !== scope.tenantId
    ) {
      throw new Error(
        'Notification tenant does not match inbox scope.',
      );
    }

    if (collection.has(notification.id)) {
      throw new Error(
        `Notification "${notification.id}" already exists.`,
      );
    }

    collection.set(
      notification.id,
      this.clone(notification),
    );

    this.getArchivedIds(scope).delete(
      notification.id,
    );
  }

  // =====================================================
  // FIND BY ID
  // =====================================================

  public async findById(
    scope: NotificationInboxScope,
    notificationId: string,
  ): Promise<NotificationRecord | null> {
    const collection = this.getCollection(scope);

    const record = collection.get(notificationId);

    if (!record) {
      return null;
    }

    return this.clone(record);
  }

  // =====================================================
  // LIST
  // =====================================================

  public async list(
    scope: NotificationInboxScope,
    query?: NotificationInboxQuery,
  ): Promise<NotificationRecord[]> {
    const collection = this.getCollection(scope);

    const archivedIds = this.getArchivedIds(scope);

    let results = Array.from(
      collection.values(),
    );

    // ---------------------------------------------------
    // CATEGORY FILTER
    // ---------------------------------------------------

    if (query?.category) {
      results = results.filter(
        record =>
          record.category === query.category,
      );
    }

    // ---------------------------------------------------
    // NOTIFICATION STATUS FILTER
    // ---------------------------------------------------

    if (
      query?.status === NotificationStatus.UNREAD
    ) {
      results = results.filter(
        record =>
          !archivedIds.has(record.id) &&
          record.readAt === null,
      );
    } else if (
      query?.status === NotificationStatus.READ
    ) {
      results = results.filter(
        record =>
          !archivedIds.has(record.id) &&
          record.readAt !== null,
      );
    } else if (
      query?.status === NotificationStatus.ARCHIVED
    ) {
      results = results.filter(
        record =>
          archivedIds.has(record.id),
      );
    } else {
      // Default inbox excludes archived notifications.
      results = results.filter(
        record =>
          !archivedIds.has(record.id),
      );
    }

    // ---------------------------------------------------
    // DATE FILTER
    // ---------------------------------------------------

    if (query?.fromDate !== undefined) {
      results = results.filter(
        record =>
          record.createdAt >= query.fromDate!,
      );
    }

    if (query?.toDate !== undefined) {
      results = results.filter(
        record =>
          record.createdAt <= query.toDate!,
      );
    }

    // ---------------------------------------------------
    // SORT: NEWEST FIRST
    // ---------------------------------------------------

    results.sort(
      (a, b) =>
        b.createdAt - a.createdAt,
    );

    // ---------------------------------------------------
    // PAGINATION
    // ---------------------------------------------------

    const offset = query?.offset ?? 0;

    const limit = query?.limit;

    if (limit !== undefined) {
      results = results.slice(
        offset,
        offset + limit,
      );
    } else if (offset > 0) {
      results = results.slice(offset);
    }

    // ---------------------------------------------------
    // RETURN CLONED RECORDS
    // ---------------------------------------------------

    return results.map(
      record => this.clone(record),
    );
  }

  // =====================================================
  // COUNT UNREAD
  // =====================================================

  public async countUnread(
    scope: NotificationInboxScope,
  ): Promise<number> {
    const collection = this.getCollection(scope);

    const archivedIds = this.getArchivedIds(scope);

    return Array.from(
      collection.values(),
    ).filter(
      record =>
        !archivedIds.has(record.id) &&
        record.readAt === null,
    ).length;
  }

  // =====================================================
  // MARK READ
  // =====================================================

  public async markRead(
    scope: NotificationInboxScope,
    notificationId: string,
    readAt: number,
  ): Promise<boolean> {
    const collection = this.getCollection(scope);

    const record = collection.get(notificationId);

    if (!record) {
      return false;
    }

    if (
      this.getArchivedIds(scope).has(notificationId)
    ) {
      return false;
    }

    collection.set(notificationId, {
      ...record,
      readAt,
    });

    return true;
  }

  // =====================================================
  // MARK ALL READ
  // =====================================================

  public async markAllRead(
    scope: NotificationInboxScope,
    readAt: number,
  ): Promise<number> {
    const collection = this.getCollection(scope);

    const archivedIds = this.getArchivedIds(scope);

    let updatedCount = 0;

    for (const [id, record] of collection.entries()) {
      if (
        !archivedIds.has(id) &&
        record.readAt === null
      ) {
        collection.set(id, {
          ...record,
          readAt,
        });

        updatedCount += 1;
      }
    }

    return updatedCount;
  }

  // =====================================================
  // ARCHIVE
  // =====================================================

  public async archive(
    scope: NotificationInboxScope,
    notificationId: string,
  ): Promise<boolean> {
    const collection = this.getCollection(scope);

    if (!collection.has(notificationId)) {
      return false;
    }

    this.getArchivedIds(scope).add(
      notificationId,
    );

    return true;
  }

  // =====================================================
  // DELETE
  // =====================================================

  public async delete(
    scope: NotificationInboxScope,
    notificationId: string,
  ): Promise<boolean> {
    const collection = this.getCollection(scope);

    const deleted = collection.delete(
      notificationId,
    );

    this.getArchivedIds(scope).delete(
      notificationId,
    );

    return deleted;
  }
}
