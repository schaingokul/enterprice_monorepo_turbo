export type ApiErrorType =
  | 'NETWORK'
  | 'TIMEOUT'
  | 'AUTHENTICATION'
  | 'AUTHORIZATION'
  | 'VALIDATION'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'SERVER'
  | 'UNKNOWN';

export interface ApiErrorDetails {
  code?: string;
  field?: string;

  [key: string]: unknown;
}

export interface ApiErrorParams {
  message: string;

  type: ApiErrorType;

  status?: number;

  code?: string;

  details?: ApiErrorDetails;

  requestId?: string;
}

export class ApiError extends Error {
  public readonly type: ApiErrorType;

  public readonly status?: number;

  public readonly code?: string;

  public readonly details?: ApiErrorDetails;

  public readonly requestId?: string;

  constructor(params: ApiErrorParams) {
    super(params.message);

    this.name = 'ApiError';

    this.type = params.type;
    this.status = params.status;
    this.code = params.code;
    this.details = params.details;
    this.requestId = params.requestId;

    Object.setPrototypeOf(this, ApiError.prototype);
  }
}