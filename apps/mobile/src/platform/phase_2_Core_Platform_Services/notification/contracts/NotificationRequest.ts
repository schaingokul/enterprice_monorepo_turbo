import type { NotificationChannel } from './NotificationChannel';

export interface NotificationRequest {
  id: string;

  title: string;
  body: string;

  category: string;

  channels: NotificationChannel[];

  data?: Record<string, unknown>;

  userId?: string;
  tenantId?: string;

  source?: 'BACKEND' | 'LOCAL' | 'SYSTEM';
}