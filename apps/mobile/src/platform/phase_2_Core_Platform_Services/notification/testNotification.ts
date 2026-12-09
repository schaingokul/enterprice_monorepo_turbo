
// import {
//   DependencyContainer,
// } from '../../phase_1_Core_Foundation/dependency/DependencyContainer';

// import {
//   NotificationDependencyKey,
// } from './di/NotificationDependencyKey';

// import {
//   NotificationChannel,
// } from './contracts/NotificationChannel';

// export async function testNotification(
//   container: DependencyContainer,
// ): Promise<void> {

//   const notificationEngine = container.resolve(
//     NotificationDependencyKey.NotificationEngine,
//   );

//   const inboxService = container.resolve(
//     NotificationDependencyKey.NotificationInboxService,
//   );

//   const scope = {
//     userId: 'test-user-001',
//     tenantId: 'test-tenant-001',
//   };

//   console.log('--- NOTIFICATION TEST STARTED ---');

//   try {
//     // 1. Dispatch notification
//     const result = await notificationEngine.dispatch({
//       id: `test-notification-${Date.now()}`,
//       title: 'Test Notification',
//       body: 'Your Notification module is working!',
//       category: 'SYSTEM',
//       channels: [NotificationChannel.IN_APP],
//       userId: scope.userId,
//       tenantId: scope.tenantId,
//     });

//     console.log('Dispatch result:', result);

//     // 2. Retrieve inbox notifications
//     const notifications =
//       await inboxService.getNotifications(scope);

//     console.log(
//       'Inbox notifications:',
//       notifications,
//     );

//     // 3. Retrieve unread count
//     const unreadCount =
//       await inboxService.getUnreadCount(scope);

//     console.log(
//       'Unread count:',
//       unreadCount,
//     );

//     console.log(
//       '--- NOTIFICATION TEST COMPLETED ---',
//     );

//   } catch (error) {
//     console.error(
//       '[Notification Test] Failed:',
//       error,
//     );
//   }
// }
