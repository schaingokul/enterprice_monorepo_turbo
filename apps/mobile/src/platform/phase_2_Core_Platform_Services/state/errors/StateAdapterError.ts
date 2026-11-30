/**
 * State Adapter Error
 *
 * Thrown when a State Adapter operation fails.
 *
 * Examples:
 * - Adapter initialization failure
 * - Adapter configuration failure
 * - Store creation failure
 * - Dispatch failure
 * - Unsupported adapter operation
 */

import {
  StateEngineError,
} from './StateEngineError';

export interface StateAdapterErrorOptions {
  readonly adapterName?: string;
  readonly operation?: string;
  readonly cause?: unknown;
  readonly details?: Record<
    string,
    unknown
  >;
}

export class StateAdapterError
  extends StateEngineError
{
  public readonly adapterName?: string;

  public readonly operation?: string;

  constructor(
    message: string,
    options: StateAdapterErrorOptions = {},
  ) {
    super(
      message,
      {
        code:
          'STATE_ADAPTER_ERROR',

        cause:
          options.cause,

        details: {
          ...options.details,

          ...(options.adapterName
            ? {
                adapterName:
                  options.adapterName,
              }
            : {}),

          ...(options.operation
            ? {
                operation:
                  options.operation,
              }
            : {}),
        },
      },
    );

    this.name =
      'StateAdapterError';

    this.adapterName =
      options.adapterName;

    this.operation =
      options.operation;

    Object.setPrototypeOf(
      this,
      new.target.prototype,
    );
  }
}