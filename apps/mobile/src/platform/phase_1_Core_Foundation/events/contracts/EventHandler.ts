import { Event } from './Event';

export type EventHandler<
  TPayload = unknown,
> = (
  event: Event<TPayload>,
) => void | Promise<void>;