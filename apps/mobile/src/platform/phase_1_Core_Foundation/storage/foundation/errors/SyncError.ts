
import { ERROR_CODES, type ErrorCode } from '../constants';
import { StorageError } from './StorageError';

/**
 * Error thrown during synchronization.
 *
 * Examples:
 * - API sync failed
 * - Network unavailable
 * - Sync timeout
 * - Retry exhausted
 */
export class SyncError extends StorageError {
  /**
   * Synchronization operation that failed.
   */
  public readonly operation?: 'push' | 'pull' | 'queue' | 'retry';

  /**
   * Number of retry attempts.
   */
  public readonly retryCount?: number;

  constructor(
    message: string,
    options?: {
      operation?: 'push' | 'pull' | 'queue' | 'retry';
      retryCount?: number;
      code?: ErrorCode;
      cause?: unknown;
      context?: Readonly<Record<string, unknown>>;
    },
  ) {
    super(
      options?.code ?? ERROR_CODES.SYNC_FAILED,
      message,
      {
        cause: options?.cause,
        context: options?.context,
      },
    );

    if (
      options?.retryCount !== undefined &&
      (!Number.isInteger(options.retryCount) || options.retryCount < 0)
    ) {
      throw new RangeError('retryCount must be a non-negative integer');
    }

    this.name = 'SyncError';
    this.operation = options?.operation;
    this.retryCount = options?.retryCount;
  }
}
