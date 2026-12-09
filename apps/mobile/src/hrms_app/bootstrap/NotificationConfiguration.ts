import { NotificationChannel } from "../../platform/phase_2_Core_Platform_Services/notification";


export interface NotificationConfiguration {
  readonly enabled: boolean;

  readonly enabledChannels: readonly NotificationChannel[];

  readonly inbox: {
    readonly enabled: boolean;
  };

  readonly permissions: {
    readonly requestOnStartup: boolean;
  };
}

export const NotificationConfiguration: NotificationConfiguration = {
  enabled: true,

  enabledChannels: [
    NotificationChannel.IN_APP,
    NotificationChannel.LOCAL,
  ],

  inbox: {
    enabled: true,
  },

  permissions: {
    requestOnStartup: false,
  },
};