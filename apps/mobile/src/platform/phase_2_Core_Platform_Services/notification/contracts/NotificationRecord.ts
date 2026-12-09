import type { NotificationChannel } from './NotificationChannel';
import { NotificationMedia } from './NotificationMedia';

export interface NotificationRecord {
  id: string;
  title: string;
  body: string;
  category: string;

  createdAt: number;
  readAt?: number | null;
  archivedAt?: number | null;

  source: 'BACKEND' | 'LOCAL' | 'SYSTEM';

  userId?: string;
  tenantId?: string;

  channels: NotificationChannel[];

  data?: Record<string, unknown>;
  readonly media?: readonly NotificationMedia[];
}

// media: [
//   {
//     id: 'media-001',
//     type: 'IMAGE',
//     uri: 'https://example.com/employee-award.jpg',
//     mimeType: 'image/jpeg',
//     altText: 'Employee award announcement',
//   },
//   {
//     id: 'media-002',
//     type: 'DOCUMENT',
//     uri: 'https://example.com/announcement.pdf',
//     fileName: 'Company Announcement.pdf',
//     mimeType: 'application/pdf',
//   },
// ]