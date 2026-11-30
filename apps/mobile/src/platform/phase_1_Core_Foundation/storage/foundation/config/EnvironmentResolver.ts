
import type { Environment } from '../types/Environment';

import type { EnvironmentConfig } from './EnvironmentConfig';

/**
 * Resolves environment information for one
 * Storage SDK instance.
 *
 * Each SDK instance owns its own resolver.
 */
export class EnvironmentResolver {
  private readonly config: EnvironmentConfig;

  constructor(config: EnvironmentConfig) {
    this.config = Object.freeze({ ...config });
  }

  /**
   * Get complete environment configuration.
   */
  getConfig(): EnvironmentConfig {
    return this.config;
  }

  /**
   * Get application name.
   */
  getApplication(): string {
    return this.config.application;
  }

  /**
   * Get tenant identifier.
   */
  getTenant(): string | undefined {
    return this.config.tenant;
  }

  /**
   * Get current environment.
   */
  getEnvironment(): Environment {
    return this.config.environment;
  }

  /**
   * Check whether current environment matches.
   */
  is(environment: Environment): boolean {
    return this.config.environment === environment;
  }

  /**
   * Check development environment.
   */
  isDevelopment(): boolean {
    return this.is('development');
  }

  /**
   * Check test environment.
   */
  isTest(): boolean {
    return this.is('test');
  }

  /**
   * Check UAT environment.
   */
  isUAT(): boolean {
    return this.is('uat');
  }

  /**
   * Check staging environment.
   */
  isStaging(): boolean {
    return this.is('staging');
  }

  /**
   * Check production environment.
   */
  isProduction(): boolean {
    return this.is('production');
  }
}
