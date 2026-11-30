/**
 * Unsupported Version Error
 *
 * Thrown when a provider version is not supported by
 * any registered adapter.
 *
 * Example:
 *
 * Redux 6.x installed
 * but only Redux v4 and v5 adapters are registered.
 */

import {
  StateEngineError,
} from './StateEngineError';

export interface UnsupportedVersionErrorOptions {
  readonly provider: string;
  readonly version: string;
  readonly supportedVersions?: string[];
}

export class UnsupportedVersionError
  extends StateEngineError
{
  public readonly provider: string;

  public readonly version: string;

  public readonly supportedVersions: string[];

  constructor(
    options: UnsupportedVersionErrorOptions,
  ) {
    const supportedVersions =
      options.supportedVersions ?? [];

    const supportedText =
      supportedVersions.length > 0
        ? ` Supported versions: ${supportedVersions.join(', ')}.`
        : '';

    super(
      `Provider "${options.provider}" ` +
        `version "${options.version}" is not supported.` +
        supportedText,
      {
        code:
          'UNSUPPORTED_VERSION',

        details: {
          provider:
            options.provider,

          version:
            options.version,

          supportedVersions,
        },
      },
    );

    this.name =
      'UnsupportedVersionError';

    this.provider =
      options.provider;

    this.version =
      options.version;

    this.supportedVersions =
      supportedVersions;

    Object.setPrototypeOf(
      this,
      new.target.prototype,
    );
  }
}