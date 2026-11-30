import { Engine } from '../../engineRegister/Engine';

import { EventBus } from './contracts/EventBus';

import { DefaultEventBus } from './core/DefaultEventBus';

export class EventEngine
  implements Engine
{
  readonly name = 'event';

  private eventBus: EventBus | null =
    null;

  initialize(): void {
    this.eventBus =
      new DefaultEventBus();

    console.log(
      '[EventEngine] initialized',
    );
  }

  getEventBus(): EventBus {
    if (!this.eventBus) {
      throw new Error(
        'EventEngine has not been initialized',
      );
    }

    return this.eventBus;
  }

  dispose(): void {
    this.eventBus?.clear();

    this.eventBus = null;

    console.log(
      '[EventEngine] disposed',
    );
  }
}