export const HRMSRoute = {
  Splash: 'Splash',

  ClientLogin: 'ClientLogin',
} as const;

export type HRMSRouteName =
  typeof HRMSRoute[keyof typeof HRMSRoute];