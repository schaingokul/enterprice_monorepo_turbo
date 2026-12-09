import { createContext } from 'react';

import type { DefaultNotificationEngine } from '../engine/DefaultNotificationEngine';
import type { NotificationInboxService } from '../services/NotificationInboxService';

export interface NotificationContextValue {
  readonly engine: DefaultNotificationEngine;
  readonly inboxService: NotificationInboxService;
}

export const NotificationEngineContext =
  createContext<NotificationContextValue | null>(null);