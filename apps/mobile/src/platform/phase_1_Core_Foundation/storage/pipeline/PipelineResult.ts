
/**
 * Result returned by a pipeline execution.
 */
export class PipelineResult<T = unknown> {
  constructor(
    public readonly success: boolean,
    public readonly data?: T,
    public readonly error?: Error,
  ) {}

  /**
   * Create a successful pipeline result.
   */
  static success<T>(data: T): PipelineResult<T> {
    return new PipelineResult<T>(true, data);
  }

  /**
   * Create a failed pipeline result.
   */
  static failure(error: Error): PipelineResult<never> {
    return new PipelineResult<never>(false, undefined, error);
  }
}
