
import type { EventName } from '../constants';
import type { IEventEmitter } from '../interfaces/IEventEmitter';

/**
 * Event callback handler.
 */
export type EventHandler<T = unknown> = (
  payload?: T,
) => void;

/**
 * Internal event emitter.
 *
 * Used by:
 * - Storage lifecycle
 * - Plugins
 * - Analytics
 * - Debug logging
 */
export class EventEmitter implements IEventEmitter {
  private readonly listeners = new Map<
    EventName,
    Set<EventHandler>
  >();

  /**
   * Subscribe to an event.
   *
   * Returns an unsubscribe function.
   */
  on<T = unknown>(
    event: EventName,
    handler: EventHandler<T>,
  ): () => void {
    let handlers = this.listeners.get(event);

    if (!handlers) {
      handlers = new Set<EventHandler>();
      this.listeners.set(event, handlers);
    }

    handlers.add(handler as EventHandler);

    return () => {
      this.off(event, handler);
    };
  }

  /**
   * Subscribe to an event for its next occurrence only.
   *
   * Returns an unsubscribe function.
   */
  once<T = unknown>(
    event: EventName,
    handler: EventHandler<T>,
  ): () => void {
    let unsubscribe = (): void => {};

    const wrappedHandler: EventHandler<T> = payload => {
      unsubscribe();
      handler(payload);
    };

    unsubscribe = this.on(event, wrappedHandler);

    return unsubscribe;
  }

  /**
   * Remove a previously registered event listener.
   */
  off<T = unknown>(
    event: EventName,
    handler: EventHandler<T>,
  ): void {
    const handlers = this.listeners.get(event);

    if (!handlers) {
      return;
    }

    handlers.delete(handler as EventHandler);

    if (handlers.size === 0) {
      this.listeners.delete(event);
    }
  }

  /**
   * Emit an event.
   *
   * Payload is optional for events without data.
   */
  emit<T = unknown>(
    event: EventName,
    payload?: T,
  ): void {
    const handlers = this.listeners.get(event);

    if (!handlers || handlers.size === 0) {
      return;
    }

    // Snapshot listeners to safely handle
    // subscription changes during dispatch.
    const currentHandlers = Array.from(handlers);

    currentHandlers.forEach(handler => {
      try {
        handler(payload);
      } catch {
        // Prevent one listener from breaking others.
      }
    });
  }

  /**
   * Remove all listeners for an event,
   * or remove all listeners when no event is provided.
   */
  removeAllListeners(event?: EventName): void {
    if (event !== undefined) {
      this.listeners.delete(event);
      return;
    }

    this.listeners.clear();
  }

  /**
   * Remove all listeners.
   *
   * Compatibility alias.
   */
  clear(): void {
    this.removeAllListeners();
  }

  /**
   * Check whether an event has listeners.
   */
  has(event: EventName): boolean {
    return (this.listeners.get(event)?.size ?? 0) > 0;
  }

  /**
   * Get the number of listeners registered for an event.
   */
  listenerCount(event: EventName): number {
    return this.listeners.get(event)?.size ?? 0;
  }
}
