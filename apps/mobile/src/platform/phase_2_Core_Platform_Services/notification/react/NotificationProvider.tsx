
import React, {
  useContext,
  useMemo,
  type ReactNode,
} from 'react';

import {
  platform,
} from '../../../Platform';

import {
  NotificationDependencyKey,
} from '../di/NotificationDependencyKey';

import type {
  DefaultNotificationEngine,
} from '../engine/DefaultNotificationEngine';

import type {
  NotificationInboxService,
} from '../services/NotificationInboxService';

import {
  NotificationEngineContext,
} from './NotificationEngineContext';

interface NotificationProviderProps {
  readonly children: ReactNode;
}

/**
 * Provides existing Notification dependencies
 * to descendant React components.
 *
 * Responsibilities:
 * - Resolve NotificationEngine.
 * - Resolve NotificationInboxService.
 * - Expose both through React Context.
 *
 * Does NOT:
 * - Create dependencies.
 * - Register dependencies.
 * - Initialize engines.
 * - Dispose engines.
 */
export const NotificationProvider: React.FC<
  NotificationProviderProps
> = ({
  children,
}) => {
  const container = platform.dependencyContainer;

  /**
   * Resolve existing NotificationEngine.
   */
  const notificationEngine = useMemo(() => {
    const engine: DefaultNotificationEngine =
      container.resolve(
        NotificationDependencyKey.NotificationEngine,
      );

    if (!engine) {
      throw new Error(
        '[NotificationProvider] NotificationEngine is not registered.',
      );
    }

    return engine;
  }, [container]);

  /**
   * Resolve existing NotificationInboxService.
   */
  const notificationInboxService = useMemo(() => {
    const service: NotificationInboxService =
      container.resolve(
        NotificationDependencyKey.NotificationInboxService,
      );

    if (!service) {
      throw new Error(
        '[NotificationProvider] NotificationInboxService is not registered.',
      );
    }

    return service;
  }, [container]);

  /**
   * Expose existing dependencies.
   */
  const contextValue = useMemo(
    () => ({
      engine: notificationEngine,
      inboxService: notificationInboxService,
    }),
    [
      notificationEngine,
      notificationInboxService,
    ],
  );

  return (
    <NotificationEngineContext.Provider
      value={contextValue}
    >
      {children}
    </NotificationEngineContext.Provider>
  );
};

/**
 * Access Notification dependencies from React components.
 */
export function useNotificationContext() {
  const context = useContext(
    NotificationEngineContext,
  );

  if (!context) {
    throw new Error(
      '[useNotificationContext] Notification dependencies are unavailable. ' +
      'Wrap your component with NotificationProvider.',
    );
  }

  return context;
}

/**
 * Access NotificationEngine directly when needed.
 */
export function useNotificationEngine():
  DefaultNotificationEngine {
  return useNotificationContext().engine;
}
