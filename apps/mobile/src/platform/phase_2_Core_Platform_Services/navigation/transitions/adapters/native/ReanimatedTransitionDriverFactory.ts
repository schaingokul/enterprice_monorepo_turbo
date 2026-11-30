
import { ReanimatedTransitionDriver } from './ReanimatedTransitionDriver';

import type {
  ReanimatedTransitionValues,
  TransitionDimensions,
} from './ReanimatedTransitionDriver';

import type {
  TransitionAnimationDriver,
} from '../../controllers/TransitionAnimationDriver';

export class ReanimatedTransitionDriverFactory {

  create(
    values: ReanimatedTransitionValues,
    dimensions: TransitionDimensions,
  ): TransitionAnimationDriver {

    return new ReanimatedTransitionDriver(
      values,
      dimensions,
    );
  }
}
