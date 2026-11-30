
/**
 * Promise timeout options.
 */
export interface PromiseTimeoutOptions {
  /**
   * Timeout duration in milliseconds.
   */
  readonly timeout: number;

  /**
   * Custom timeout message.
   */
  readonly message?: string;
}

/**
 * Result of safely executing an asynchronous operation.
 */
export type SafePromiseResult<T> =
  | {
      readonly success: true;
      readonly data: T;
    }
  | {
      readonly success: false;
      readonly error: Error;
    };

/**
 * Promise utility helper.
 */
export class PromiseUtil {
  /**
   * Validate duration.
   */
  private static validateDuration(
    milliseconds: number,
    name: string,
  ): void {
    if (
      !Number.isFinite(milliseconds) ||
      milliseconds < 0
    ) {
      throw new RangeError(
        `${name} must be a finite, non-negative number.`,
      );
    }
  }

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
        : 'An unknown asynchronous error occurred.',
    );
  }

  /**
   * Add timeout to a promise.
   *
   * Note:
   * This does not cancel the original operation.
   *
   * Example:
   * await PromiseUtil.timeout(
   *   storage.initialize(),
   *   { timeout: 5000 },
   * );
   */
  static timeout<T>(
    promise: Promise<T>,
    options: PromiseTimeoutOptions,
  ): Promise<T> {
    this.validateDuration(options.timeout, 'Timeout');

    return new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        const error = new Error(
          options.message ??
            `Promise timeout after ${options.timeout}ms`,
        );

        error.name = 'PromiseTimeoutError';

        reject(error);
      }, options.timeout);

      promise
        .then(result => {
          clearTimeout(timer);
          resolve(result);
        })
        .catch(error => {
          clearTimeout(timer);
          reject(error);
        });
    });
  }

  /**
   * Safely execute an asynchronous operation.
   *
   * Returns a discriminated result.
   */
  static async safe<T>(
    operation: () => Promise<T>,
  ): Promise<SafePromiseResult<T>> {
    try {
      const data = await operation();

      return {
        success: true,
        data,
      };
    } catch (error: unknown) {
      return {
        success: false,
        error: this.normalizeError(error),
      };
    }
  }

  /**
   * Execute operations in parallel.
   *
   * Rejects if any operation fails.
   */
  static async all<T>(
    operations: ReadonlyArray<() => Promise<T>>,
  ): Promise<T[]> {
    return Promise.all(
      operations.map(operation => operation()),
    );
  }

  /**
   * Execute operations sequentially.
   *
   * Stops when an operation fails.
   */
  static async sequential<T>(
    operations: ReadonlyArray<() => Promise<T>>,
  ): Promise<T[]> {
    const results: T[] = [];

    for (const operation of operations) {
      results.push(await operation());
    }

    return results;
  }

  /**
   * Delay execution.
   */
  static delay(milliseconds: number): Promise<void> {
    this.validateDuration(milliseconds, 'Delay');

    return new Promise(resolve => {
      setTimeout(resolve, milliseconds);
    });
  }
}
