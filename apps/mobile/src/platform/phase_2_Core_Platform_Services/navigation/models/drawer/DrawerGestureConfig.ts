export interface DrawerGestureConfig {
  readonly enabled?: boolean;

  readonly swipeToOpen?: boolean;

  readonly swipeToClose?: boolean;

  readonly edgeWidth?: number;

  readonly closeThreshold?: number;

  readonly velocityThreshold?: number;

  readonly enableOverDrag?: boolean;

  readonly panDirection?: 'horizontal' | 'vertical';
}