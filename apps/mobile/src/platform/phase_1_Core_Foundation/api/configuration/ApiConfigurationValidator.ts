
import type { ApiConfiguration } from './ApiConfiguration';

export class ApiConfigurationValidator {
  static validate(configuration: ApiConfiguration): void {
    if (!configuration.baseUrl?.trim()) {
      throw new Error('API base URL is required.');
    }

    try {
      const url = new URL(configuration.baseUrl);
      if (!['http:', 'https:'].includes(url.protocol)) {
        throw new Error();
      }
    } catch {
      throw new Error('API base URL must be a valid HTTP or HTTPS URL.');
    }

    if (
      !Number.isFinite(configuration.timeoutMs) ||
      configuration.timeoutMs <= 0
    ) {
      throw new Error('API timeout must be greater than zero.');
    }

    const { retry } = configuration;

    if (
      !Number.isInteger(retry.maxRetries) ||
      retry.maxRetries < 0
    ) {
      throw new Error('API maxRetries must be a non-negative integer.');
    }

    if (
      !Number.isFinite(retry.retryDelayMs) ||
      retry.retryDelayMs < 0
    ) {
      throw new Error('API retryDelayMs must be non-negative.');
    }

    if (
      !Number.isFinite(retry.maxRetryDelayMs) ||
      retry.maxRetryDelayMs < retry.retryDelayMs
    ) {
      throw new Error(
        'API maxRetryDelayMs must be greater than or equal to retryDelayMs.',
      );
    }
  }
}
