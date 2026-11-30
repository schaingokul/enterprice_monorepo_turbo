export type EventErrorType =
  | 'INVALID_EVENT'
  | 'INVALID_EVENT_TYPE'
  | 'HANDLER_ERROR';

export class EventError extends Error {
  readonly type: EventErrorType;

  readonly cause?: unknown;

  constructor(options: {
    message: string;
    type: EventErrorType;
    cause?: unknown;
  }) {
    super(options.message);

    this.name = 'EventError';

    this.type = options.type;

    this.cause = options.cause;
  }
}