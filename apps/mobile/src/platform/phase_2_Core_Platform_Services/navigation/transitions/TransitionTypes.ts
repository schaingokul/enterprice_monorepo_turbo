
import type { RouteParams } from '../types';
import type { NavigatorType } from '../models/Navigator';

/**
 * Supported transition animation types.
 */
export type TransitionType =
  | 'slide'
  | 'fade'
  | 'none'
  | 'custom';

/**
 * Direction of screen movement.
 */
export type TransitionDirection =
  | 'up'
  | 'down'
  | 'left'
  | 'right';

/**
 * Navigation operations supported by the transition system.
 */
export type TransitionAction =
  | 'navigate'
  | 'jumpTo'
  | 'push'
  | 'replace'
  | 'goBack'
  | 'reset';

/**
 * Transition lifecycle.
 */
export type TransitionStatus =
  | 'idle'
  | 'preparing'
  | 'exiting'
  | 'navigating'
  | 'entering'
  | 'completed'
  | 'cancelled'
  | 'failed';

/**
 * Transition execution mode.
 */
export type TransitionMode =
  | 'sequential'
  | 'parallel';

/**
 * Easing configuration.
 */
export type TransitionEasing =
  | 'linear'
  | 'easeIn'
  | 'easeOut'
  | 'easeInOut'
  | 'cubicIn'
  | 'cubicOut'
  | 'cubicInOut';

/**
 * Unique identity of a screen participating in a transition.
 */
export interface TransitionScreenIdentity {
  treeName?: string;

  routeName: string;

  navigatorName?: string;

  navigatorType?: NavigatorType;

  routeKey?: string;

  params?: RouteParams;
}

/**
 * Description of a navigation transition request.
 */
export interface TransitionRequest {
  id: string;

  action: TransitionAction;

  from?: TransitionScreenIdentity;

  to?: TransitionScreenIdentity;

  params?: RouteParams;

  source?: string;

  timestamp: number;
}

/**
 * Animation execution result.
 */
export interface TransitionAnimationResult {
  finished: boolean;
  cancelled?: boolean;
  reason?: string;
}

/**
 * Transition execution context.
 */
export interface TransitionContext {
  request: TransitionRequest;

  status: TransitionStatus;

  startedAt?: number;

  completedAt?: number;

  error?: string;
}

/**
 * Screen animation capabilities.
 *
 * The actual implementation will be connected
 * to the Reanimated-based controller later.
 */
export interface TransitionScreenController {
  enter(): Promise<TransitionAnimationResult>;

  exit(): Promise<TransitionAnimationResult>;

  cancel(): void;
}

/**
 * Transition lifecycle listener.
 */
export interface TransitionListener {
  onStatusChange?: (
    context: TransitionContext,
  ) => void;

  onComplete?: (
    context: TransitionContext,
  ) => void;

  onError?: (
    context: TransitionContext,
    error: Error,
  ) => void;
}
