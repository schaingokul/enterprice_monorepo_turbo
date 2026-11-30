/**
 * State Engine Not Initialized Error
 *
 * Thrown when a State Engine operation is attempted
 * before the engine has been initialized.
 */

import {
  StateEngineError,
} from './StateEngineError';

export class StateEngineNotInitializedError
  extends StateEngineError
{
  constructor(
    message =
      'State Engine is not initialized.',
  ) {
    super(
      message,
      {
        code:
          'STATE_ENGINE_NOT_INITIALIZED',
      },
    );

    this.name =
      'StateEngineNotInitializedError';

    Object.setPrototypeOf(
      this,
      new.target.prototype,
    );
  }
}