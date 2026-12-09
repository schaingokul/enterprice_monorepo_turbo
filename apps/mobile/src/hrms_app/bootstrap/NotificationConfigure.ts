import {
  DependencyContainer,
} from '../../platform/phase_1_Core_Foundation/dependency/DependencyContainer';

import {
  NotificationDependencyKey,
} from '../../platform/phase_2_Core_Platform_Services/notification/di/NotificationDependencyKey';

import {
  registerNotificationDependencies,
} from '../../platform/phase_2_Core_Platform_Services/notification/di/registerNotificationDependencies';

import {
  InAppNotificationAdapter,
  NotificationScopeResolver,
} from '../../platform/phase_2_Core_Platform_Services/notification/adapters/InAppNotificationAdapter';

import {
  NotificationConfiguration,
} from './NotificationConfiguration';
import { LocalNotificationAdapter } from '../../platform/phase_2_Core_Platform_Services/notification/adapters/LocalNotificationAdapter';

export function NotificationConfigure(
  container: DependencyContainer,
): void {

  if (!NotificationConfiguration.enabled) {
    return;
  }

  const testScopeResolver: NotificationScopeResolver = {
    getCurrentScope: async () => ({
      userId: 'test-user-001',
      tenantId: 'test-tenant-001',
    }),
  };

  const notificationEngine = container.resolve(
    NotificationDependencyKey.NotificationEngine,
  );

  registerNotificationDependencies(container);

  const inboxService = container.resolve(
    NotificationDependencyKey.NotificationInboxService,
  );

  const inAppAdapter = new InAppNotificationAdapter(
    inboxService,
    testScopeResolver,
  );

  const localNotificationAdapter =
  new LocalNotificationAdapter();

  notificationEngine.configure([
    inAppAdapter,
    localNotificationAdapter
  ]);

  console.log(
    '[NotificationConfigure] Notification configured',
  );
}