import type { EventType } from '../types';

export interface IAnalytics {
  /**
   * Initialize the analytics service.
   */
  initialize(): Promise<void>;

  /**
   * Track a storage SDK event.
   */
  track(
    event: EventType,
    properties?: Readonly<Record<string, unknown>>,
  ): Promise<void>;

  /**
   * Record a custom numeric metric.
   */
  recordMetric(
    name: string,
    value: number,
    properties?: Readonly<Record<string, unknown>>,
  ): Promise<void>;

  /**
   * Flush pending analytics events.
   */
  flush(): Promise<void>;

  /**
   * Release analytics resources.
   */
  destroy(): Promise<void>;
}