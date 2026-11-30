
import { ERROR_CODES, type ErrorCode } from '../constants';
import type { PluginType } from '../types';
import { StorageError } from './StorageError';

/**
 * Error thrown by storage plugins.
 *
 * Examples:
 * - Cache plugin failure
 * - TTL plugin failure
 * - Migration failure
 * - Analytics failure
 */
export class PluginError extends StorageError {
  /**
   * Plugin which caused the error.
   */
  public readonly plugin?: PluginType;

  /**
   * Plugin operation that failed.
   */
  public readonly operation?: 'initialize' | 'execute' | 'destroy';

  constructor(
    message: string,
    options?: {
      plugin?: PluginType;
      operation?: 'initialize' | 'execute' | 'destroy';
      code?: ErrorCode;
      cause?: unknown;
      context?: Readonly<Record<string, unknown>>;
    },
  ) {
    super(
      options?.code ?? ERROR_CODES.PLUGIN_EXECUTION_FAILED,
      message,
      {
        cause: options?.cause,
        context: options?.context,
      },
    );

    this.name = 'PluginError';
    this.plugin = options?.plugin;
    this.operation = options?.operation;
  }
}
