
import { ERROR_CODES, type ErrorCode } from '../constants';
import { StorageError } from './StorageError';

/**
 * Error thrown when validation fails.
 *
 * Used for:
 * - Invalid keys
 * - Invalid values
 * - Invalid configuration
 * - Invalid namespaces
 */
export class ValidationError extends StorageError {
  /**
   * Field which caused the validation failure.
   */
  public readonly field?: string;

  constructor(
    message: string,
    options?: {
      field?: string;
      code?: ErrorCode;
      cause?: unknown;
      context?: Readonly<Record<string, unknown>>;
    },
  ) {
    super(
      options?.code ?? ERROR_CODES.VALIDATION_FAILED,
      message,
      {
        cause: options?.cause,
        context: options?.context,
      },
    );

    this.name = 'ValidationError';
    this.field = options?.field;
  }
}
