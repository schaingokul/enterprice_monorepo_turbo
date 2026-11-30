
/**
 * Analytics plugin configuration.
 */
export interface AnalyticsConfig {
  /**
   * Enable analytics tracking.
   */
  readonly enabled: boolean;

  /**
   * Track storage read operations.
   */
  readonly trackReads?: boolean;

  /**
   * Track storage write operations.
   */
  readonly trackWrites?: boolean;

  /**
   * Track delete operations.
   */
  readonly trackDeletes?: boolean;

  /**
   * Track storage performance.
   */
  readonly trackPerformance?: boolean;

  /**
   * Track storage errors.
   */
  readonly trackErrors?: boolean;

  /**
   * Automatically flush collected metrics.
   */
  readonly autoFlush?: boolean;

  /**
   * Flush interval in milliseconds.
   */
  readonly flushInterval?: number;

  /**
   * Maximum number of events stored before flushing.
   */
  readonly maxBufferSize?: number;

  /**
   * Enable detailed debug metrics.
   */
  readonly verbose?: boolean;

  /**
   * Custom analytics event prefix.
   */
  readonly eventPrefix?: string;

  /**
   * Custom non-sensitive metadata attached
   * to analytics events.
   */
  readonly metadata?: Readonly<Record<string, unknown>>;
}
