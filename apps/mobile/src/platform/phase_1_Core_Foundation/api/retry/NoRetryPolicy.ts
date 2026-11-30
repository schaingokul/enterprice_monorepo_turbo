import {
  RetryContext,
  RetryPolicy,
} from '../contracts';

export class NoRetryPolicy
  implements RetryPolicy
{
  shouldRetry(_context: RetryContext): boolean {
    return false;
  }

  getDelay(_context: RetryContext): number {
    return 0;
  }
}