
import { ERROR_CODES, type ErrorCode } from '../constants';
import type { ProviderType } from '../types';

import { StorageError } from './StorageError';

/**
 * Error thrown by storage provider implementations.
 *
 * Examples:
 * - MMKV initialization failure
 * - Provider unavailable
 * - Provider operation failure
 * - Provider read/write failure
 */
export class ProviderError extends StorageError {
  /**
   * Provider implementation type.
   * Example: mmkv, sqlite, async-storage.
   */
  public readonly provider?: ProviderType;

  /**
   * Registered provider instance name.
   * Example: employee-storage.
   */
  public readonly providerName?: string;

  constructor(
    message: string,
    options?: {
      provider?: ProviderType;
      providerName?: string;
      code?: ErrorCode;
      cause?: unknown;
      context?: Readonly<Record<string, unknown>>;
    },
  ) {
    super(
      options?.code ?? ERROR_CODES.PROVIDER_OPERATION_FAILED,
      message,
      {
        cause: options?.cause,
        context: options?.context,
      },
    );

    this.name = 'ProviderError';

    this.provider = options?.provider;

    this.providerName = options?.providerName;
  }
}
