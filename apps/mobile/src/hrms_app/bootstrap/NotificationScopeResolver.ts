
import type {
  NotificationInboxScope,
} from '../../platform/phase_2_Core_Platform_Services/notification/contracts/NotificationInboxQuery';

import type {
  NotificationScopeResolver,
} from '../../platform/phase_2_Core_Platform_Services/notification/adapters/InAppNotificationAdapter';

export class HRMSNotificationScopeResolver
  implements NotificationScopeResolver {

  public async getCurrentScope(): Promise<NotificationInboxScope> {

    // TODO: Retrieve these values from your actual
    // authenticated user and tenant context.

    throw new Error(
      'Notification scope resolver is not connected to authentication.',
    );
  }
}