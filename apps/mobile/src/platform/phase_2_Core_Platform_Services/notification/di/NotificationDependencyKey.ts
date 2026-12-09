
import type { DependencyKey } from '../../../phase_1_Core_Foundation/dependency/DependencyKey';

import type {
  DefaultNotificationEngine,
} from '../engine/DefaultNotificationEngine';

import type {
  NotificationRepository,
} from '../contracts/NotificationRepository';

import type {
  NotificationInboxService,
} from '../services/NotificationInboxService';

import { LocalNotificationAdapter } from '../adapters/LocalNotificationAdapter';

export const NotificationDependencyKey = {
  NotificationEngine:
    Symbol('Notification.NotificationEngine') as
      DependencyKey<DefaultNotificationEngine>,

  NotificationRepository:
    Symbol('Notification.NotificationRepository') as
      DependencyKey<NotificationRepository>,

  NotificationInboxService:
    Symbol('Notification.NotificationInboxService') as
      DependencyKey<NotificationInboxService>,

LocalNotificationAdapter:
  Symbol.for('Notification.LocalNotificationAdapter') as 
      DependencyKey<LocalNotificationAdapter>,
      
} as const;
