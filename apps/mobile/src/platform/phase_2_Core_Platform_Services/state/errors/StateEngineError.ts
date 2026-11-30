/**
 * State Engine Base Error
 *
 * Base error class for all State Engine related errors.
 *
 * Specific errors should extend this class:
 *
 * - StateEngineNotInitializedError
 * - StateStoreNotFoundError
 * - StateAdapterError
 * - UnsupportedVersionError
 */

export interface StateEngineErrorOptions {
  readonly code?: string;
  readonly cause?: unknown;
  readonly details?: Record<
    string,
    unknown
  >;
}

export class StateEngineError
  extends Error
{
  public readonly code: string;

  public readonly details?: Record<
    string,
    unknown
  >;

  public readonly cause?: unknown;

  constructor(
    message: string,
    options: StateEngineErrorOptions = {},
  ) {
    super(message);

    this.name =
      'StateEngineError';

    this.code =
      options.code ??
      'STATE_ENGINE_ERROR';

    this.details =
      options.details;

    this.cause =
      options.cause;

    /*
     * Required when extending Error in some
     * JavaScript/TypeScript runtime configurations.
     */
    Object.setPrototypeOf(
      this,
      new.target.prototype,
    );
  }
}