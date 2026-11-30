import { Event } from './Event';
import { EventHandler } from './EventHandler';

export interface EventBus {
  publish<TPayload>(
    event: Event<TPayload>,
  ): Promise<void>;

  subscribe<TPayload>(
    eventType: string,
    handler: EventHandler<TPayload>,
  ): () => void;

  unsubscribe<TPayload>(
    eventType: string,
    handler: EventHandler<TPayload>,
  ): void;

  clear(): void;
}