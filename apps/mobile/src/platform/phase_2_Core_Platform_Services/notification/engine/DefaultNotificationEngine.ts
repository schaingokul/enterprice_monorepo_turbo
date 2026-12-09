import type { Engine } from '../../../engineRegister/Engine';

import {
  NotificationChannel,
  type NotificationChannel as NotificationChannelType,
} from '../contracts/NotificationChannel';

import type { NotificationRecord } from '../contracts/NotificationRecord';

import type { NotificationRequest } from '../contracts/NotificationRequest';

import type { NotificationChannelAdapter } from '../contracts/NotificationChannelAdapter';

import { NotificationError } from '../errors/NotificationError';


export interface NotificationDispatchFailure {
  channel: NotificationChannelType;
  error: unknown;
}

export interface NotificationDispatchResult {
  notification: NotificationRecord;
  deliveredChannels: NotificationChannelType[];
  failedChannels: NotificationDispatchFailure[];
}

type NotificationEngineState =
  | 'CREATED'
  | 'INITIALIZING'
  | 'INITIALIZED'
  | 'FAILED'
  | 'DISPOSED';

export class DefaultNotificationEngine implements Engine {
  public readonly name = 'notification';

  private state: NotificationEngineState = 'CREATED';

  private readonly adapters = new Map<
    NotificationChannelType,
    NotificationChannelAdapter
  >();

  private readonly initializedAdapters: NotificationChannelAdapter[] = [];

  /**
   * Register application-provided channel adapters.
   * Must be called before Platform initializes the engine.
   */
  public configure(
    adapters: NotificationChannelAdapter[],
  ): void {
    if (this.state !== 'CREATED') {
      throw new NotificationError(
        'INVALID_CONFIGURATION',
        'NotificationEngine can only be configured before initialization.',
      );
    }

    const nextAdapters = new Map<
      NotificationChannelType,
      NotificationChannelAdapter
    >();

    for (const adapter of adapters) {
      if (nextAdapters.has(adapter.channel)) {
        throw new NotificationError(
          'DUPLICATE_CHANNEL',
          `Duplicate notification channel: ${adapter.channel}`,
        );
      }

      nextAdapters.set(adapter.channel, adapter);
    }

    this.adapters.clear();

    for (const [channel, adapter] of nextAdapters) {
      this.adapters.set(channel, adapter);
    }
  }

  /**
   * Engine lifecycle initialization.
   */
  public async initialize(): Promise<void> {
    if (this.state === 'INITIALIZED') {
      return;
    }

    if (this.state === 'DISPOSED') {
      throw new NotificationError(
        'ALREADY_DISPOSED',
        'NotificationEngine has already been disposed.',
      );
    }

    if (this.state !== 'CREATED') {
      throw new NotificationError(
        'ALREADY_INITIALIZED',
        `Cannot initialize NotificationEngine from state ${this.state}.`,
      );
    }

    this.state = 'INITIALIZING';

    try {
      for (const adapter of this.adapters.values()) {
        await adapter.initialize();

        this.initializedAdapters.push(adapter);
      }

      this.state = 'INITIALIZED';
    } catch (error) {
      this.state = 'FAILED';

      await this.cleanupInitializedAdapters();

      throw new NotificationError(
        'CHANNEL_INITIALIZATION_FAILED',
        'Failed to initialize a notification channel.',
        error,
      );
    }
  }

  /**
   * Deliver a notification to the requested channels.
   *
   * A failure in one channel does not prevent delivery
   * attempts through the other requested channels.
   */
  public async dispatch(
    request: NotificationRequest,
  ): Promise<NotificationDispatchResult> {
    this.ensureInitialized();

    if (!request.id.trim()) {
      throw new NotificationError(
        'INVALID_CONFIGURATION',
        'Notification ID is required.',
      );
    }

    if (!request.title.trim()) {
      throw new NotificationError(
        'INVALID_CONFIGURATION',
        'Notification title is required.',
      );
    }

    if (request.channels.length === 0) {
      throw new NotificationError(
        'INVALID_CONFIGURATION',
        'At least one notification channel is required.',
      );
    }

    const notification: NotificationRecord = {
      id: request.id,
      title: request.title,
      body: request.body,
      category: request.category,
      createdAt: Date.now(),
      source: request.source ?? 'SYSTEM',
      channels: [...new Set(request.channels)],
      userId: request.userId,
      tenantId: request.tenantId,
      data: request.data,
      readAt: null,
    };

    const deliveredChannels: NotificationChannelType[] = [];

    const failedChannels: NotificationDispatchFailure[] = [];

    const deliveryResults = await Promise.all(
      notification.channels.map(async channel => {
        const adapter = this.adapters.get(channel);

        if (!adapter) {
          return {
            channel,
            error: new NotificationError(
              'CHANNEL_NOT_REGISTERED',
              `Notification channel ${channel} is not registered.`,
            ),
          };
        }

        try {
          await adapter.deliver(notification);

          return {
            channel,
            error: undefined,
          };
        } catch (error) {
          return {
            channel,
            error,
          };
        }
      }),
    );

    for (const result of deliveryResults) {
      if (result.error !== undefined) {
        failedChannels.push({
          channel: result.channel,
          error: result.error,
        });
      } else {
        deliveredChannels.push(result.channel);
      }
    }

    return {
      notification,
      deliveredChannels,
      failedChannels,
    };
  }

  /**
   * Returns the registered adapter for a channel.
   */
  public getAdapter(
    channel: NotificationChannelType,
  ): NotificationChannelAdapter | undefined {
    return this.adapters.get(channel);
  }

  public isInitialized(): boolean {
    return this.state === 'INITIALIZED';
  }

  public getState(): NotificationEngineState {
    return this.state;
  }

  /**
   * Release initialized channel adapters in reverse order.
   */
  public async dispose(): Promise<void> {
    if (this.state === 'DISPOSED') {
      return;
    }

    await this.cleanupInitializedAdapters();

    this.state = 'DISPOSED';
  }

  private ensureInitialized(): void {
    if (this.state !== 'INITIALIZED') {
      throw new NotificationError(
        'NOT_INITIALIZED',
        'NotificationEngine must be initialized before dispatching notifications.',
      );
    }
  }

  private async cleanupInitializedAdapters(): Promise<void> {
    let firstError: unknown;

    for (const adapter of [...this.initializedAdapters].reverse()) {
      try {
        await adapter.dispose();
      } catch (error) {
        if (firstError === undefined) {
          firstError = error;
        }
      }
    }

    this.initializedAdapters.length = 0;

    if (firstError !== undefined) {
      throw firstError;
    }
  }
}