import { EventBus } from '../contracts/EventBus';
import { Event } from '../contracts/Event';
import { EventHandler } from '../contracts/EventHandler';
import { EventError } from '../errors/EventError';
import { EventHandlerRegistry } from '../types/event.types';

export class DefaultEventBus
  implements EventBus
{
  private readonly handlers: EventHandlerRegistry =
    new Map();

  async publish<TPayload>(
    event: Event<TPayload>,
  ): Promise<void> {
    this.validateEvent(event);

    const handlers =
      this.handlers.get(event.type);

    if (!handlers || handlers.size === 0) {
      return;
    }

    const handlerList =
      Array.from(handlers);

    for (const handler of handlerList) {
      try {
        await handler(event);
      } catch (error) {
        throw new EventError({
          message:
            `Event handler failed for "${event.type}"`,
          type: 'HANDLER_ERROR',
          cause: error,
        });
      }
    }
  }

  subscribe<TPayload>(
    eventType: string,
    handler: EventHandler<TPayload>,
  ): () => void {
    this.validateEventType(eventType);

    if (!handler) {
      throw new EventError({
        message:
          'Event handler is required',
        type: 'INVALID_EVENT',
      });
    }

    let handlers =
      this.handlers.get(eventType);

    if (!handlers) {
      handlers = new Set();

      this.handlers.set(
        eventType,
        handlers,
      );
    }

    handlers.add(
      handler as EventHandler,
    );

    return () => {
      this.unsubscribe(
        eventType,
        handler,
      );
    };
  }

  unsubscribe<TPayload>(
    eventType: string,
    handler: EventHandler<TPayload>,
  ): void {
    this.validateEventType(eventType);

    const handlers =
      this.handlers.get(eventType);

    if (!handlers) {
      return;
    }

    handlers.delete(
      handler as EventHandler,
    );

    if (handlers.size === 0) {
      this.handlers.delete(eventType);
    }
  }

  clear(): void {
    this.handlers.clear();
  }

  private validateEvent<
    TPayload,
  >(
    event: Event<TPayload>,
  ): void {
    if (!event) {
      throw new EventError({
        message: 'Event is required',
        type: 'INVALID_EVENT',
      });
    }

    this.validateEventType(
      event.type,
    );
  }

  private validateEventType(
    eventType: string,
  ): void {
    if (
      typeof eventType !== 'string' ||
      eventType.trim().length === 0
    ) {
      throw new EventError({
        message:
          'Event type must be a non-empty string',
        type: 'INVALID_EVENT_TYPE',
      });
    }
  }
}