import { ApiError } from './ApiError';
import { HttpRequest } from './HttpRequest';

export interface RetryContext {
  attempt: number;

  error: ApiError;

  request: HttpRequest;
}

export interface RetryPolicy {
  shouldRetry(context: RetryContext): boolean;

  getDelay(context: RetryContext): number;
}