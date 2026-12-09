export const NotificationChannel = {
  IN_APP: 'IN_APP',
  LOCAL: 'LOCAL',
  PUSH: 'PUSH',
} as const;

export type NotificationChannel =
  (typeof NotificationChannel)[keyof typeof NotificationChannel];