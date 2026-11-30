
import {
  EVENT_NAMES,
  type EventName,
} from '../constants';

import type { EventHandler } from './EventEmitter';
import { EventEmitter } from './EventEmitter';

import type {
  StorageErrorEvent,
  StorageSetEvent,
  StorageGetEvent,
  StorageUpdateEvent,
  StorageRemoveEvent,
  StorageClearEvent,
} from './StorageEvents';

/**
 * Supported lifecycle events.
 */
const LIFECYCLE_EVENTS: ReadonlySet<EventName> = new Set([
  EVENT_NAMES.INITIALIZED,
  EVENT_NAMES.DESTROYED,
  EVENT_NAMES.STARTED,
  EVENT_NAMES.STOPPED,
]);

/**
 * Central event dispatcher.
 *
 * Responsible for publishing typed Storage SDK events.
 */
export class EventDispatcher {
  private readonly emitter: EventEmitter;

  constructor(emitter?: EventEmitter) {
    this.emitter = emitter ?? new EventEmitter();
  }

  /**
   * Subscribe to an event.
   *
   * Returns an unsubscribe function.
   */
  on<T = unknown>(
    event: EventName,
    handler: EventHandler<T>,
  ): () => void {
    return this.emitter.on(event, handler);
  }

  /**
   * Remove an event listener.
   */
  off<T = unknown>(
    event: EventName,
    handler: EventHandler<T>,
  ): void {
    this.emitter.off(event, handler);
  }

  once<T = unknown>(
    event: EventName,
    handler: EventHandler<T>,
  ): () => void {
    return this.emitter.once(event, handler);
  }

  /**
   * Publish storage set event.
   */
  dispatchSet(event: StorageSetEvent): void {
    this.emitter.emit(EVENT_NAMES.SET, event);
  }

  /**
   * Publish storage get event.
   */
  dispatchGet(event: StorageGetEvent): void {
    this.emitter.emit(EVENT_NAMES.GET, event);
  }

  /**
   * Publish storage update event.
   */
  dispatchUpdate(event: StorageUpdateEvent): void {
    this.emitter.emit(EVENT_NAMES.UPDATE, event);
  }

  /**
   * Publish storage remove event.
   */
  dispatchRemove(event: StorageRemoveEvent): void {
    this.emitter.emit(EVENT_NAMES.REMOVE, event);
  }

  /**
   * Publish storage clear event.
   */
  dispatchClear(event: StorageClearEvent): void {
    this.emitter.emit(EVENT_NAMES.CLEAR, event);
  }

  /**
   * Publish storage error event.
   */
  dispatchError(event: StorageErrorEvent): void {
    this.emitter.emit(EVENT_NAMES.ERROR, event);
  }

  /**
   * Publish supported lifecycle events.
   */
  dispatchLifecycle(
    event: EventName,
    payload?: unknown,
  ): void {
    if (!LIFECYCLE_EVENTS.has(event)) {
      return;
    }

    this.emitter.emit(event, payload);
  }

  /**
   * Check whether an event has active listeners.
   */
  has(event: EventName): boolean {
    return this.emitter.has(event);
  }

  /**
   * Get the number of listeners registered for an event.
   */
  listenerCount(event: EventName): number {
    return this.emitter.listenerCount(event);
  }

  /**
   * Remove all event listeners.
   */
  clear(): void {
    this.emitter.clear();
  }
}
