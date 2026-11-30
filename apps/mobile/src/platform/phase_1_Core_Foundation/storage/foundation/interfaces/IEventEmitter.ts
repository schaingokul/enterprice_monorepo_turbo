
import type { EventName } from '../constants';

/**
 * Listener function for storage events.
 */
export type EventListener<T = unknown> = (
  payload?: T,
) => void;

/**
 * Event emitter contract.
 */
export interface IEventEmitter {
  /**
   * Subscribe to an event.
   *
   * Returns an unsubscribe function.
   */
  on<T = unknown>(
    event: EventName,
    listener: EventListener<T>,
  ): () => void;

  /**
   * Subscribe to an event for its next occurrence only.
   *
   * Returns an unsubscribe function.
   */
  once<T = unknown>(
    event: EventName,
    listener: EventListener<T>,
  ): () => void;

  /**
   * Remove a previously registered listener.
   */
  off<T = unknown>(
    event: EventName,
    listener: EventListener<T>,
  ): void;

  /**
   * Dispatch an event to registered listeners.
   */
  emit<T = unknown>(
    event: EventName,
    payload?: T,
  ): void;

  /**
   * Remove all listeners, or listeners for a specific event.
   */
  removeAllListeners(event?: EventName): void;

  /**
   * Check whether an event has registered listeners.
   */
  has(event: EventName): boolean;

  /**
   * Get the number of registered listeners.
   */
  listenerCount(event: EventName): number;
}
