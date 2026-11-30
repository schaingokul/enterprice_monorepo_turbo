import type { ScreenTransitionConfig } from '../TransitionConfig';

import { TransitionController } from './TransitionController';

import type { TransitionAnimationDriver } from './TransitionAnimationDriver';

export interface TransitionAnimationDriverFactory {
  create(): TransitionAnimationDriver;
}

export class TransitionControllerFactory {

  create(
    driver: TransitionAnimationDriver,
    config: ScreenTransitionConfig,
  ): TransitionController {

    return new TransitionController(
      driver,
      config,
    );
  }
}