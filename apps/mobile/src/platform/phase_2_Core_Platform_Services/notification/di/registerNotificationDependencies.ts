
import type {
  DependencyContainer,
} from '../../../phase_1_Core_Foundation/dependency/DependencyContainer';
import { LocalNotificationAdapter } from '../adapters/LocalNotificationAdapter';

import type {
  NotificationRepository,
} from '../contracts/NotificationRepository';

import {
  InMemoryNotificationRepository,
} from '../repositories/InMemoryNotificationRepository';

import {
  NotificationInboxService,
} from '../services/NotificationInboxService';

import {
  NotificationDependencyKey,
} from './NotificationDependencyKey';


export interface NotificationDependencyOptions {
  readonly repository?: NotificationRepository;
}

export function registerNotificationDependencies(
  container: DependencyContainer,
  options: NotificationDependencyOptions = {},
): void {
  const repository =
    options.repository ??
    new InMemoryNotificationRepository();

  const inboxService =
    new NotificationInboxService(repository);

  // Local notification adapter
  const localNotificationAdapter =
    new LocalNotificationAdapter();

  container.register(
    NotificationDependencyKey.NotificationRepository,
    repository,
  );

  // Register local notification adapter
  container.register(
    NotificationDependencyKey.LocalNotificationAdapter,
    localNotificationAdapter,
  );

  container.register(
    NotificationDependencyKey.NotificationInboxService,
    inboxService,
  );
}
