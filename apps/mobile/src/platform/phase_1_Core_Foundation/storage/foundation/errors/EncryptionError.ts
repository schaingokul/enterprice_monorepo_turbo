
import { ERROR_CODES, type ErrorCode } from '../constants';

import { StorageError } from './StorageError';

/**
 * Error thrown during encryption or decryption.
 *
 * Examples:
 * - AES encryption failure
 * - Invalid encryption key
 * - Authentication tag verification failure
 * - Decryption failure
 */
export class EncryptionError extends StorageError {
  /**
   * Encryption algorithm used.
   */
  public readonly algorithm?: string;

  /**
   * Encryption operation that failed.
   */
  public readonly operation?: 'encrypt' | 'decrypt';

  constructor(
    message: string,
    options?: {
      algorithm?: string;
      operation?: 'encrypt' | 'decrypt';
      code?: ErrorCode;
      cause?: unknown;
      context?: Readonly<Record<string, unknown>>;
    },
  ) {
    super(
      options?.code ?? ERROR_CODES.ENCRYPTION_FAILED,
      message,
      {
        cause: options?.cause,
        context: options?.context,
      },
    );

    this.name = 'EncryptionError';

    this.algorithm = options?.algorithm;

    this.operation = options?.operation;
  }
}
