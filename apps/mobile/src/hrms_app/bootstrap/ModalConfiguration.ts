export interface ModalConfiguration {
  readonly enabled: boolean;

  readonly defaults: {
    readonly animationEnabled: boolean;
    readonly animationDuration: number;
    readonly closeOnBackdropPress: boolean;
    readonly closeOnBackButtonPress: boolean;
  };
}

export const ModalConfiguration: ModalConfiguration = {
  enabled: true,

  defaults: {
    animationEnabled: true,
    animationDuration: 300,
    closeOnBackdropPress: true,
    closeOnBackButtonPress: true,
  },
};