import { useMemo } from 'react';

import { useNotificationContext } from './NotificationProvider';

import type { SendNotificationInput } from '../contracts/SendNotificationInput';

export function useNotification() {
  const { engine, inboxService } = useNotificationContext();

  return useMemo(
    () => ({
      // Generic notification API
      send: (request: SendNotificationInput) => {
        const id =
          request.id ??
          `notification-${Date.now()}-${Math.random()
            .toString(36)
            .slice(2, 8)}`;

        return engine.dispatch({
          ...request,
          id,
        });
      },

      // Advanced API
      dispatch: engine.dispatch.bind(engine),

      // Engine APIs
      getState: engine.getState.bind(engine),
      isInitialized: engine.isInitialized.bind(engine),

      // Inbox APIs
      getNotifications: inboxService.getNotifications.bind(inboxService),
      getNotification: inboxService.getNotification.bind(inboxService),
      getUnreadCount: inboxService.getUnreadCount.bind(inboxService),
      markAsRead: inboxService.markAsRead.bind(inboxService),
      markAllAsRead: inboxService.markAllAsRead.bind(inboxService),
      archive: inboxService.archive.bind(inboxService),
      delete: inboxService.delete.bind(inboxService),
    }),
    [engine, inboxService],
  );
}

// import { useMemo } from 'react';

// import {
//   useNotificationContext,
// } from './NotificationProvider';

// export function useNotification() {
//   const {
//     engine,
//     inboxService,
//   } = useNotificationContext();

//   return useMemo(
//     () => ({
//       // Notification engine
//       dispatch: engine.dispatch.bind(engine),
//       getState: engine.getState.bind(engine),
//       isInitialized: engine.isInitialized.bind(engine),

//       // Notification inbox
//       getNotifications:
//         inboxService.getNotifications.bind(inboxService),

//       getNotification:
//         inboxService.getNotification.bind(inboxService),

//       getUnreadCount:
//         inboxService.getUnreadCount.bind(inboxService),

//       markAsRead:
//         inboxService.markAsRead.bind(inboxService),

//       markAllAsRead:
//         inboxService.markAllAsRead.bind(inboxService),

//       archive:
//         inboxService.archive.bind(inboxService),

//       delete:
//         inboxService.delete.bind(inboxService),
//     }),
//     [
//       engine,
//       inboxService,
//     ],
//   );
// }
