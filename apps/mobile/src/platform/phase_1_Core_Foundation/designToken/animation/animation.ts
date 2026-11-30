import { Duration } from './duration';
import { Easing } from './easing';

/**
 * Complete animation token collection.
 */
export const Animation = {
  duration: Duration,
  easing: Easing,
} as const;

export type AnimationType = typeof Animation;
