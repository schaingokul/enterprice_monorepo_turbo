
import type { Event } from '../../../phase_1_Core_Foundation/events/contracts/Event';
import type { EventBus } from '../../../phase_1_Core_Foundation/events/contracts/EventBus';

import type { IModalEventEmitter } from '../contracts/IModalEventEmitter';
import { ModalId } from '../models';
import type { ModalEvent } from '../models/ModalEvent';

const MODAL_EVENT_TYPES: readonly ModalEvent['type'][] = [
  'modal:opening',
  'modal:opened',
  'modal:closing',
  'modal:closed',
  'modal:confirmed',
  'modal:cancelled',
  'modal:dismissed',
];

export class ModalEventEmitterAdapter
  implements IModalEventEmitter
{
  private readonly subscriptions = new Set<() => void>();

  constructor(
    private readonly eventBus: EventBus,
  ) {}
    removeListeners(modalId: ModalId): void {
        throw new Error('Method not implemented.');
    }

  /**
   * Subscribe to all modal lifecycle events.
   */
  subscribe(
    listener: (event: ModalEvent) => void,
  ): () => void {
    const unsubscribeFunctions = MODAL_EVENT_TYPES.map(
      eventType =>
        this.eventBus.subscribe<ModalEvent>(
          eventType,
          event => {
            listener(event.payload);
          },
        ),
    );

    return this.trackSubscription(() => {
      unsubscribeFunctions.forEach(unsubscribe => unsubscribe());
    });
  }

  /**
   * Subscribe to a specific modal event type.
   */
  subscribeTo<TType extends ModalEvent['type']>(
    eventType: TType,
    listener: (
      event: Extract<ModalEvent, { type: TType }>,
    ) => void,
  ): () => void {
    const unsubscribe = this.eventBus.subscribe<
      Extract<ModalEvent, { type: TType }>
    >(
      eventType,
      event => {
        listener(event.payload);
      },
    );

    return this.trackSubscription(unsubscribe);
  }

  /**
   * Publish a modal lifecycle event.
   */
  emit(event: ModalEvent): void {
    const foundationEvent: Event<ModalEvent> = {
      type: event.type,
      payload: event,
    };

    void this.eventBus.publish(foundationEvent).catch(error => {
      console.error(
        '[ModalEventEmitterAdapter] Failed to publish modal event:',
        error,
      );
    });
  }

  /**
   * Remove all subscriptions managed by this adapter.
   */
  removeAllListeners(): void {
    for (const unsubscribe of Array.from(this.subscriptions)) {
      unsubscribe();
    }

    this.subscriptions.clear();
  }

  /**
   * Track subscriptions and provide idempotent cleanup.
   */
  private trackSubscription(
    unsubscribe: () => void,
  ): () => void {
    let active = true;

    const trackedUnsubscribe = () => {
      if (!active) {
        return;
      }

      active = false;

      unsubscribe();

      this.subscriptions.delete(trackedUnsubscribe);
    };

    this.subscriptions.add(trackedUnsubscribe);

    return trackedUnsubscribe;
  }
}
