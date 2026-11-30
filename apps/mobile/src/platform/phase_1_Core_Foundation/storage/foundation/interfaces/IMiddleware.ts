import type { EventType } from '../types';

export interface IMiddleware {
  /**
   * Unique middleware name.
   */
  readonly name: string;

  /**
   * Executed before the storage operation.
   */
  before(event: EventType, payload?: unknown): Promise<void>;

  /**
   * Executed after the storage operation.
   */
  after(event: EventType, payload?: unknown): Promise<void>;

  /**
   * Executed when an operation throws an error.
   */
  onError(event: EventType, error: Error): Promise<void>;
}
