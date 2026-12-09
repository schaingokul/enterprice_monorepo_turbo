import {
  NotificationChannel,
} from '../contracts/NotificationChannel';

import type {
  NotificationChannelAdapter,
} from '../contracts/NotificationChannelAdapter';

import type {
  NotificationRecord,
} from '../contracts/NotificationRecord';

import type {
  NotificationInboxScope,
} from '../contracts/NotificationInboxQuery';

import {
  NotificationInboxService,
} from '../services/NotificationInboxService';

export interface NotificationScopeResolver {
  getCurrentScope(): Promise<NotificationInboxScope>;
}

export class InAppNotificationAdapter
  implements NotificationChannelAdapter {

  public readonly channel = NotificationChannel.IN_APP;

  constructor(
    private readonly inboxService: NotificationInboxService,
    private readonly scopeResolver: NotificationScopeResolver,
  ) {}

  public async initialize(): Promise<void> {
    // The repository is configured by the application.
    // No native resources are required by this adapter.
  }

  public async deliver(
    notification: NotificationRecord,
  ): Promise<void> {
    const scope = await this.scopeResolver.getCurrentScope();

    await this.inboxService.receive(
      scope,
      notification,
    );
  }

  public async dispose(): Promise<void> {
    // No resources owned by this adapter.
  }
}