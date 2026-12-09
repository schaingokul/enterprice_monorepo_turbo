import type { NotificationStatus } from '../models/NotificationStatus';

export interface NotificationInboxScope {
  userId: string;
  tenantId?: string;
}

export interface NotificationInboxQuery {
  category?: string;
  status?: NotificationStatus;

  fromDate?: number;
  toDate?: number;

  limit?: number;
  offset?: number;
}