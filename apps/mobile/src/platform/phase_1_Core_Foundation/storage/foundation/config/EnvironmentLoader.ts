
import type { Environment } from '../types/Environment';

import { ValidationError } from '../errors/ValidationError';

import type { EnvironmentConfig } from './EnvironmentConfig';

/**
 * Environment variables supplied by the host application.
 */
export interface EnvironmentVariables {
  readonly APP_NAME?: string;
  readonly APP_TENANT?: string;
  readonly APP_ENV?: string;
}

export class EnvironmentLoader {
  /**
   * Supported runtime environments.
   *
   * Keep this list synchronized with the canonical
   * Environment type.
   */
  private static readonly SUPPORTED_ENVIRONMENTS:
    readonly Environment[] = [
      'development',
      'test',
      'uat',
      'staging',
      'production',
    ];

  /**
   * Load and validate environment configuration
   * from values supplied by the host application.
   */
  static load(
    variables: EnvironmentVariables,
  ): EnvironmentConfig {
    const application = variables.APP_NAME?.trim();
    const tenant = variables.APP_TENANT?.trim();
    const environment = variables.APP_ENV?.trim();

    if (!application) {
      throw new ValidationError(
        'Application name is not configured',
        {
          field: 'APP_NAME',
        },
      );
    }

    if (!environment) {
      throw new ValidationError(
        'Application environment is not configured',
        {
          field: 'APP_ENV',
        },
      );
    }

    this.validateEnvironment(environment);

    return {
      application,
      tenant: tenant || undefined,
      environment,
    };
  }

  /**
   * Validate the runtime environment.
   */
  private static validateEnvironment(
    environment: string,
  ): asserts environment is Environment {
    if (
      !this.SUPPORTED_ENVIRONMENTS.includes(
        environment as Environment,
      )
    ) {
      throw new ValidationError(
        `Unsupported environment: ${environment}`,
        {
          field: 'APP_ENV',
        },
      );
    }
  }
}
