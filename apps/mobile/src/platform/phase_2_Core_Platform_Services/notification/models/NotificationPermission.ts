export const NotificationPermission = {
  NOT_DETERMINED: 'NOT_DETERMINED',
  GRANTED: 'GRANTED',
  DENIED: 'DENIED',
  PROVISIONAL: 'PROVISIONAL',
  UNAVAILABLE: 'UNAVAILABLE',
} as const;

export type NotificationPermission =
  (typeof NotificationPermission)[keyof typeof NotificationPermission];