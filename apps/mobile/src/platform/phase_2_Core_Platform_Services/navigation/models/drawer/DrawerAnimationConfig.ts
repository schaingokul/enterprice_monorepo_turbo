export type DrawerAnimationType =
  | 'slide'
  | 'spring'
  | 'fade'
  | 'none';

export interface DrawerAnimationConfig {
  readonly enabled?: boolean;

  readonly type?: DrawerAnimationType;

  readonly duration?: number;

  readonly damping?: number;

  readonly stiffness?: number;

  readonly mass?: number;
}