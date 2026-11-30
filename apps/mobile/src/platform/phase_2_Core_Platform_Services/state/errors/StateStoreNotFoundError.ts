/**
 * State Store Not Found Error
 *
 * Thrown when a requested state store does not exist
 * in the State Engine registry.
 */

import {
  StateEngineError,
} from './StateEngineError';

export class StateStoreNotFoundError
  extends StateEngineError
{
  public readonly stateName: string;

  constructor(
    stateName: string,
  ) {
    super(
      `State store "${stateName}" was not found.`,
      {
        code:
          'STATE_STORE_NOT_FOUND',

        details: {
          stateName,
        },
      },
    );

    this.name =
      'StateStoreNotFoundError';

    this.stateName =
      stateName;

    Object.setPrototypeOf(
      this,
      new.target.prototype,
    );
  }
}