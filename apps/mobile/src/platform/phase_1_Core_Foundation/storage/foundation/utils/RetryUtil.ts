
/**
 * Retry configuration.
 */
export interface RetryOptions {
  /**
   * Maximum number of retries after the initial attempt.
   *
   * Default: 3
   */
  readonly retries?: number;

  /**
   * Initial delay between retries in milliseconds.
   *
   * Default: 1000
   */
  readonly delay?: number;

  /**
   * Enable exponential backoff.
   *
   * Default: false
   */
  readonly backoff?: boolean;

  /**
   * Maximum delay between retries in milliseconds.
   *
   * Default: 30000
   */
  readonly maxDelay?: number;

  /**
   * Callback after each failed attempt that will be retried.
   *
   * Attempt is 1-based and represents the failed attempt number.
   */
  readonly onRetry?: (error: Error, attempt: number) => void;

  /**
   * Determine whether an error should be retried.
   *
   * Return false to stop retrying.
   */
  readonly shouldRetry?: (
    error: Error,
    attempt: number,
  ) => boolean;
}

/**
 * Retry utility helper.
 */
export class RetryUtil {
  private static readonly DEFAULT_RETRIES = 3;
  private static readonly DEFAULT_DELAY = 1000;
  private static readonly DEFAULT_MAX_DELAY = 30000;

  /**
   * Normalize unknown errors.
   */
  private static normalizeError(error: unknown): Error {
    if (error instanceof Error) {
      return error;
    }

    return new Error(
      typeof error === 'string'
        ? error
        : 'An unknown retry operation error occurred.',
    );
  }

  /**
   * Validate retry configuration.
   */
  private static validateOptions(options: RetryOptions): void {
    const retries = options.retries ?? this.DEFAULT_RETRIES;
    const delay = options.delay ?? this.DEFAULT_DELAY;
    const maxDelay = options.maxDelay ?? this.DEFAULT_MAX_DELAY;

    if (!Number.isInteger(retries) || retries < 0) {
      throw new RangeError(
        'Retries must be a non-negative integer.',
      );
    }

    if (!Number.isFinite(delay) || delay < 0) {
      throw new RangeError(
        'Retry delay must be a finite, non-negative number.',
      );
    }

    if (!Number.isFinite(maxDelay) || maxDelay < 0) {
      throw new RangeError(
        'Maximum retry delay must be a finite, non-negative number.',
      );
    }
  }

  /**
   * Execute operation with retry.
   *
   * retries: 3 means one initial attempt
   * plus three additional attempts.
   */
  static async execute<T>(
    operation: () => Promise<T>,
    options: RetryOptions = {},
  ): Promise<T> {
    this.validateOptions(options);

    const retries = options.retries ?? this.DEFAULT_RETRIES;
    const delay = options.delay ?? this.DEFAULT_DELAY;
    const backoff = options.backoff ?? false;
    const maxDelay = options.maxDelay ?? this.DEFAULT_MAX_DELAY;

    let attempt = 0;

    while (true) {
      try {
        return await operation();
      } catch (caughtError: unknown) {
        const error = this.normalizeError(caughtError);

        attempt++;

        // No retries remaining.
        if (attempt > retries) {
          throw error;
        }

        // Check whether this error should be retried.
        if (
          options.shouldRetry &&
          !options.shouldRetry(error, attempt)
        ) {
          throw error;
        }

        // Notify retry callback.
        options.onRetry?.(error, attempt);

        // Calculate retry delay.
        const retryDelay = backoff
          ? Math.min(
              delay * Math.pow(2, attempt - 1),
              maxDelay,
            )
          : Math.min(delay, maxDelay);

        await this.wait(retryDelay);
      }
    }
  }

  /**
   * Delay execution.
   */
  static wait(milliseconds: number): Promise<void> {
    if (
      !Number.isFinite(milliseconds) ||
      milliseconds < 0
    ) {
      throw new RangeError(
        'Wait duration must be a finite, non-negative number.',
      );
    }

    return new Promise(resolve => {
      setTimeout(resolve, milliseconds);
    });
  }

  /**
   * Execute with a fixed total number of attempts.
   *
   * attempts: 3 means three total executions.
   */
  static async attempt<T>(
    operation: () => Promise<T>,
    attempts: number,
  ): Promise<T> {
    if (!Number.isInteger(attempts) || attempts < 1) {
      throw new RangeError(
        'Attempts must be a positive integer.',
      );
    }

    return this.execute(operation, {
      retries: attempts - 1,
    });
  }
}
