import {
  RetryContext,
  RetryPolicy,
} from '../contracts';

export class DefaultRetryPolicy
  implements RetryPolicy
{
  constructor(
    private readonly maxAttempts: number = 3,
  ) {}

  shouldRetry(
    context: RetryContext,
  ): boolean {
    if (context.attempt >= this.maxAttempts) {
      return false;
    }

    const { error, request } = context;

    if (
      error.type === 'NETWORK' ||
      error.type === 'TIMEOUT'
    ) {
      return true;
    }

    if (
      error.status === 408 ||
      error.status === 429 ||
      error.status === 502 ||
      error.status === 503 ||
      error.status === 504
    ) {
      return this.isSafeRequest(request);
    }

    return false;
  }

  getDelay(
    context: RetryContext,
  ): number {
    const baseDelay = 500;

    return baseDelay * 2 ** context.attempt;
  }

  private isSafeRequest(
    request: {
      method: string;
    },
  ): boolean {
    return (
      request.method === 'GET' ||
      request.method === 'HEAD'
    );
  }
}