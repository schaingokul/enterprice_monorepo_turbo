
import type { Environment } from '../types/Environment';

/**
 * Application environment configuration.
 *
 * Defines the runtime context in which
 * the storage engine operates.
 */
export interface EnvironmentConfig {
  /**
   * Application identifier.
   *
   * Example:
   * hrms-mobile-app
   */
  readonly application: string;

  /**
   * Tenant or company identifier.
   *
   * Optional for single-tenant applications.
   */
  readonly tenant?: string;

  /**
   * Runtime environment.
   *
   * Examples:
   * local
   * development
   * test
   * uat
   * staging
   * production
   */
  readonly environment: Environment;
}
