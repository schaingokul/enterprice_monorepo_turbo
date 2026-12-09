import { ApiClient } from "../ApiClient";
import { HttpClient, NetworkMonitor, RetryPolicy } from "../contracts";


/**
 * Holds all registered API dependency instances.
 *
 * These instances are created once per DependencyContainer
 * and shared across the API module.
 */
export interface ApiDependencyRegistration {
  readonly apiClient: ApiClient;

  readonly httpClient: HttpClient;

  readonly retryPolicy: RetryPolicy;

  readonly networkMonitor: NetworkMonitor;
}

/**
 * Describes the result of API dependency registration.
 */
export interface ApiDependencyRegistrationResult {
  readonly success: boolean;

  readonly dependencies: ApiDependencyRegistration;
}

/**
 * Contract for registering API dependencies.
 */
export interface ApiDependencyRegistrar {
  register(): ApiDependencyRegistration;
}
