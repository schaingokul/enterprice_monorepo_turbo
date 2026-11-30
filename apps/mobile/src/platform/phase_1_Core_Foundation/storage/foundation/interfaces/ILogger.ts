export interface ILogger {
  /**
   * Log a debug message.
   * Used for detailed development and diagnostic information.
   */
  debug(message: string, ...args: unknown[]): void;

  /**
   * Log an informational message.
   * Used for normal SDK lifecycle and operation information.
   */
  info(message: string, ...args: unknown[]): void;

  /**
   * Log a warning message.
   * Used for recoverable issues that do not stop execution.
   */
  warn(message: string, ...args: unknown[]): void;

  /**
   * Log an error message.
   * The optional error argument can contain the original exception.
   */
  error(
    message: string,
    error?: unknown,
    ...args: unknown[]
  ): void;
}