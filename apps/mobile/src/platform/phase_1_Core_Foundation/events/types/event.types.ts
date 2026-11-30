import { EventHandler } from '../contracts/EventHandler';

export type EventHandlerRegistry =
  Map<string, Set<EventHandler>>;