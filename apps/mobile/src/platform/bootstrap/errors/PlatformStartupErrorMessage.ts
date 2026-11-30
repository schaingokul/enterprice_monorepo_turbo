import {
  PlatformStartupError,
} from './PlatformStartupError';

import {
  PlatformStartupErrorCode,
} from './PlatformStartupErrorCode';

export function getPlatformStartupErrorMessage(
  error: unknown,
): string {

  if (error instanceof PlatformStartupError) {

    switch (error.code) {

      case PlatformStartupErrorCode.TENANT_INACTIVE:
        return 'Your organization is currently inactive.';

      case PlatformStartupErrorCode.TENANT_NOT_CONFIGURED:
        return 'Your organization could not be identified.';

      case PlatformStartupErrorCode.TENANT_CONFIGURATION_DISABLED:
        return 'Organization access is currently unavailable.';

      case PlatformStartupErrorCode.CONFIGURATION_INVALID:
        return 'Application configuration is invalid.';

      default:
        return 'The application could not be started.';
    }
  }

  return 'The application could not be started.';
}