// registry/EventRegistry.ts

export type EventHandler<T = any> = (data: T) => void;

export class EventRegistry {
  private events: Map<string, EventHandler[]>;

  constructor() {
    this.events = new Map();
  }

  subscribe<T>(event: string, handler: EventHandler<T>): void {
    const handlers = this.events.get(event) ?? [];

    handlers.push(handler);

    this.events.set(event, handlers);
  }

  unsubscribe(event: string, handler: EventHandler): void {
    const handlers = this.events.get(event);

    if (!handlers) {
      return;
    }

    const filtered = handlers.filter(item => item !== handler);

    this.events.set(event, filtered);
  }

  emit<T>(event: string, data: T): void {
    const handlers = this.events.get(event) ?? [];

    handlers.forEach(handler => {
      try {
        handler(data);
      } catch (error) {
        console.error(`Event ${event} failed`, error);
      }
    });
  }

  once<T>(event: string, handler: EventHandler<T>): void {
    const wrapper = (data: T) => {
      handler(data);

      this.unsubscribe(event, wrapper);
    };

    this.subscribe(event, wrapper);
  }

  list(): string[] {
    return [...this.events.keys()];
  }

  clear(): void {
    this.events.clear();
  }
}
