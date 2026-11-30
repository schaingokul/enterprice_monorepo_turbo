
import type { ErrorCode } from '../constants';

/**
 * Base storage SDK error.
 *
 * All specialized SDK errors extend this class.
 */
export class StorageError extends Error {
  /**
   * Unique error identifier.
   */
  public readonly code: ErrorCode;

  /**
   * Additional information about the failure.
   */
  public readonly context?: Readonly<Record<string, unknown>>;

  /**
   * Original error or failure that caused this error.
   */
  public readonly cause?: unknown;

  constructor(
    code: ErrorCode,
    message: string,
    options?: {
      cause?: unknown;
      context?: Readonly<Record<string, unknown>>;
    },
  ) {
    super(message);

    /**
     * Preserve the correct prototype for derived error classes.
     */
    Object.setPrototypeOf(this, new.target.prototype);

    this.name = new.target.name || 'StorageError';

    this.code = code;

    this.cause = options?.cause;

    this.context = options?.context
      ? { ...options.context }
      : undefined;
  }
}
