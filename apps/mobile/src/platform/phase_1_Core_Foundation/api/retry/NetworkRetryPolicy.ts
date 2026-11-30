import {
  RetryContext,
  RetryPolicy,
} from '../contracts';

export class NetworkRetryPolicy
  implements RetryPolicy
{
  constructor(
    private readonly maxAttempts: number = 3,
    private readonly delayMs: number = 1000,
  ) {}

  shouldRetry(
    context: RetryContext,
  ): boolean {
    if (context.attempt >= this.maxAttempts) {
      return false;
    }

    return (
      context.error.type === 'NETWORK' ||
      context.error.type === 'TIMEOUT'
    );
  }

  getDelay(
    _context: RetryContext,
  ): number {
    return this.delayMs;
  }
}