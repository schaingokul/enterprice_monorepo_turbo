
/**
 * Synchronization plugin configuration.
 */
export interface SyncConfig {
  /**
   * Enable synchronization.
   */
  readonly enabled: boolean;

  /**
   * HTTP method used for synchronization.
   */
  readonly method?: 'POST' | 'PUT' | 'PATCH';

  /**
   * Synchronization interval in milliseconds.
   */
  readonly interval?: number;

  /**
   * Run synchronization when the application starts.
   */
  readonly syncOnStartup?: boolean;

  /**
   * Run synchronization when network connectivity returns.
   */
  readonly syncOnReconnect?: boolean;

  /**
   * Retry failed synchronization operations.
   */
  readonly retryOnFailure?: boolean;

  /**
   * Maximum number of retry attempts.
   */
  readonly maxRetries?: number;

  /**
   * Initial retry delay in milliseconds.
   */
  readonly retryDelay?: number;

  /**
   * Maximum retry delay in milliseconds.
   */
  readonly maxRetryDelay?: number;

  /**
   * Retry delay strategy.
   */
  readonly retryBackoff?: 'fixed' | 'exponential';

  /**
   * API request timeout in milliseconds.
   */
  readonly timeout?: number;

  /**
   * Remote synchronization endpoint.
   */
  readonly endpoint?: string;

  /**
   * Synchronize only selected namespaces.
   */
  readonly namespaces?: readonly string[];

  /**
   * Enable persistent offline operation queue.
   */
  readonly offlineQueue?: boolean;

  /**
   * Maximum number of queued operations.
   */
  readonly maxQueueSize?: number;
}
