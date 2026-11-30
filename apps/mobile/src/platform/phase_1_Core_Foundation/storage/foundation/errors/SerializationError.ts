
import { ERROR_CODES, type ErrorCode } from '../constants';
import type { SerializerType } from '../types';

import { StorageError } from './StorageError';

/**
 * Error thrown during serialization or deserialization.
 *
 * Examples:
 * - JSON stringify failure
 * - JSON parse failure
 * - Binary conversion failure
 * - Compression failure
 */
export class SerializationError extends StorageError {
  /**
   * Serializer implementation that failed.
   */
  public readonly serializer?: SerializerType;

  /**
   * Serialization operation that failed.
   */
  public readonly operation?: 'serialize' | 'deserialize';

  constructor(
    message: string,
    options?: {
      serializer?: SerializerType;
      operation?: 'serialize' | 'deserialize';
      code?: ErrorCode;
      cause?: unknown;
      context?: Readonly<Record<string, unknown>>;
    },
  ) {
    super(
      options?.code ?? ERROR_CODES.SERIALIZATION_FAILED,
      message,
      {
        cause: options?.cause,
        context: options?.context,
      },
    );

    this.name = 'SerializationError';

    this.serializer = options?.serializer;

    this.operation = options?.operation;
  }
}
