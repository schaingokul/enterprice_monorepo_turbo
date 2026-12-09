export type NotificationErrorCode =
  | 'ALREADY_INITIALIZED'
  | 'ALREADY_DISPOSED'
  | 'NOT_INITIALIZED'
  | 'DUPLICATE_CHANNEL'
  | 'CHANNEL_NOT_REGISTERED'
  | 'CHANNEL_INITIALIZATION_FAILED'
  | 'CHANNEL_DELIVERY_FAILED'
  | 'CHANNEL_DISPOSAL_FAILED'
  | 'REPOSITORY_OPERATION_FAILED'
  | 'PERMISSION_DENIED'
  | 'INVALID_CONFIGURATION';

export class NotificationError extends Error {
  public readonly code: NotificationErrorCode;

  public readonly originalError?: unknown;

  constructor(
    code: NotificationErrorCode,
    message: string,
    originalError?: unknown,
  ) {
    super(message);

    this.name = 'NotificationError';
    this.code = code;
    this.originalError = originalError;

    Object.setPrototypeOf(this, NotificationError.prototype);
  }
}