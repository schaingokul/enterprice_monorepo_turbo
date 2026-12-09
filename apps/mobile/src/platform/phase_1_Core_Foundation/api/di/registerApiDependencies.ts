
import { FetchHttpClient } from '../http/FetchHttpClient';
import { ApiClient } from '../ApiClient';
import { DefaultNetworkMonitor } from '../network/DefaultNetworkMonitor';

import type {
  HttpClient,
  RetryPolicy,
  NetworkMonitor,
} from '../contracts';

import type { ApiConfiguration } from '../configuration/ApiConfiguration';

import { ApiDependencyKey } from './ApiDependencyKey';
import { DependencyContainer } from '../../dependency/DependencyContainer';

import { DefaultRetryPolicy } from '../retry/DefaultRetryPolicy';
import { NoRetryPolicy } from '../retry/NoRetryPolicy';

// --------------------------------------------------
// Network Configuration
// --------------------------------------------------

export interface ApiNetworkConfiguration {
  checkConnection: () => boolean;
  waitForConnection: () => Promise<void>;
}

// --------------------------------------------------
// Registration Options
// --------------------------------------------------

export interface ApiDependencyRegistrationOptions {
  configuration: ApiConfiguration;
  network: ApiNetworkConfiguration;
}

// --------------------------------------------------
// Registration Result
// --------------------------------------------------

export interface ApiDependencyRegistration {
  readonly apiClient: ApiClient;
  readonly httpClient: HttpClient;
  readonly retryPolicy: RetryPolicy;
  readonly networkMonitor: NetworkMonitor;
}

// --------------------------------------------------
// API Dependency Registration
// --------------------------------------------------

export function registerApiDependencies(
  container: DependencyContainer,
  options: ApiDependencyRegistrationOptions,
): ApiDependencyRegistration {

  const { configuration, network } = options;

  // 1. Prevent duplicate registration.

  if (
    container.has(ApiDependencyKey.ApiClient) ||
    container.has(ApiDependencyKey.HttpClient) ||
    container.has(ApiDependencyKey.RetryPolicy) ||
    container.has(ApiDependencyKey.NetworkMonitor)
  ) {
    throw new Error(
      'API dependencies are already registered. ' +
      'Remove existing API dependencies before registering again.',
    );
  }

  // 2. Create HTTP client.

  const httpClient = new FetchHttpClient({
    baseUrl: configuration.baseUrl,
    defaultTimeout: configuration.timeoutMs,
  });

  // 3. Create retry policy.

  const retryPolicy: RetryPolicy = configuration.retry.enabled
    ? new DefaultRetryPolicy(
        configuration.retry.maxRetries + 1,
      )
    : new NoRetryPolicy();

  // 4. Create network monitor.

  const networkMonitor = new DefaultNetworkMonitor(
    network.checkConnection,
    network.waitForConnection,
  );

  // 5. Create API client.

  const apiClient = new ApiClient({
    httpClient,
    retryPolicy,
    networkMonitor,
  });

  // 6. Register dependencies with rollback support.

  const rollbackActions: Array<() => void> = [];

  try {

    container.register(
      ApiDependencyKey.HttpClient,
      httpClient,
    );

    rollbackActions.push(() => {
      container.remove(ApiDependencyKey.HttpClient);
    });

    container.register(
      ApiDependencyKey.RetryPolicy,
      retryPolicy,
    );

    rollbackActions.push(() => {
      container.remove(ApiDependencyKey.RetryPolicy);
    });

    container.register(
      ApiDependencyKey.NetworkMonitor,
      networkMonitor,
    );

    rollbackActions.push(() => {
      container.remove(ApiDependencyKey.NetworkMonitor);
    });

    container.register(
      ApiDependencyKey.ApiClient,
      apiClient,
    );

    rollbackActions.push(() => {
      container.remove(ApiDependencyKey.ApiClient);
    });

  } catch (error) {

    // Roll back only successfully registered dependencies.

    for (const rollback of rollbackActions.reverse()) {
      rollback();
    }

    const registrationError = new Error(
      'Failed to register API dependencies.',
    );

    // Preserve original error without requiring ErrorOptions support.

    (registrationError as Error & { cause?: unknown }).cause = error;

    throw registrationError;
  }

  // 7. Return registered instances.

  return {
    apiClient,
    httpClient,
    retryPolicy,
    networkMonitor,
  };
}
