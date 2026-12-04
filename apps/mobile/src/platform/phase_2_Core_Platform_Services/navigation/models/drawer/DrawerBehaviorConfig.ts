export interface DrawerBehaviorConfig {
  readonly dismissible?: boolean;

  readonly persistent?: boolean;

  readonly modal?: boolean;

  readonly closeOnNavigation?: boolean;

  readonly closeOnRouteChange?: boolean;

  readonly lockBackgroundInteraction?: boolean;

  readonly avoidKeyboard?: boolean;

  readonly keyboardBehavior?:
    | 'none'
    | 'resize'
    | 'extend';
}