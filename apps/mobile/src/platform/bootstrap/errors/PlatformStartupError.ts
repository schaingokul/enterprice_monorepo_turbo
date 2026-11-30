import {
  PlatformStartupErrorCode,
} from './PlatformStartupErrorCode';

export class PlatformStartupError extends Error {

  readonly code: PlatformStartupErrorCode;

  constructor(
    code: PlatformStartupErrorCode,
    message: string,
  ) {
    super(message);

    this.name =
      'PlatformStartupError';

    this.code =
      code;
  }
}