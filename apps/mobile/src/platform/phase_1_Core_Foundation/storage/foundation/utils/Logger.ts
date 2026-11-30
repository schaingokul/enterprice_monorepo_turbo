
/**
 * Log levels supported by SDK.
 */
export type LogLevel =
  | 'debug'
  | 'info'
  | 'warn'
  | 'error';

/**
 * Logger configuration.
 */
export interface LoggerOptions {
  readonly enabled?: boolean;
  readonly level?: LogLevel;
  readonly prefix?: string;
}

/**
 * SDK Logger.
 */
export class Logger {
  private readonly enabled: boolean;

  private readonly level: LogLevel;

  private readonly prefix: string;

  /**
   * Log level priority.
   */
  private static readonly LEVEL_PRIORITY: Record<LogLevel, number> = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3,
  };

  constructor(options?: LoggerOptions) {
    this.enabled = options?.enabled ?? false;

    this.level = options?.level ?? 'info';

    this.prefix = options?.prefix ?? 'Storage SDK';
  }

  /**
   * Check whether a message should be logged.
   */
  private shouldLog(level: LogLevel): boolean {
    if (!this.enabled) {
      return false;
    }

    return (
      Logger.LEVEL_PRIORITY[level] >=
      Logger.LEVEL_PRIORITY[this.level]
    );
  }

  /**
   * Centralized logging method.
   */
  private log(
    level: LogLevel,
    message: string,
    data?: unknown,
  ): void {
    if (!this.shouldLog(level)) {
      return;
    }

    const formattedMessage =
      `[${this.prefix}][${level.toUpperCase()}] ${message}`;

    switch (level) {
      case 'debug':
        if (data === undefined) {
          console.debug(formattedMessage);
        } else {
          console.debug(formattedMessage, data);
        }
        break;

      case 'info':
        if (data === undefined) {
          console.info(formattedMessage);
        } else {
          console.info(formattedMessage, data);
        }
        break;

      case 'warn':
        if (data === undefined) {
          console.warn(formattedMessage);
        } else {
          console.warn(formattedMessage, data);
        }
        break;

      case 'error':
        if (data === undefined) {
          console.error(formattedMessage);
        } else {
          console.error(formattedMessage, data);
        }
        break;
    }
  }

  /**
   * Debug message.
   */
  debug(message: string, data?: unknown): void {
    this.log('debug', message, data);
  }

  /**
   * Info message.
   */
  info(message: string, data?: unknown): void {
    this.log('info', message, data);
  }

  /**
   * Warning message.
   */
  warn(message: string, data?: unknown): void {
    this.log('warn', message, data);
  }

  /**
   * Error message.
   */
  error(message: string, error?: unknown): void {
    this.log('error', message, error);
  }
}
