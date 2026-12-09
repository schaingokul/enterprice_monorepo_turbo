
export const NotificationMediaType = {
  IMAGE: 'IMAGE',
  VIDEO: 'VIDEO',
  DOCUMENT: 'DOCUMENT',
} as const;

export type NotificationMediaType =
  (typeof NotificationMediaType)[keyof typeof NotificationMediaType];

export interface NotificationMedia {
  readonly id: string;
  readonly type: NotificationMediaType;
  readonly uri: string;
  readonly fileName?: string;
  readonly mimeType?: string;
  readonly sizeBytes?: number;
  readonly altText?: string;
  readonly thumbnailUri?: string;
}
