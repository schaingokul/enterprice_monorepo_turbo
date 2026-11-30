import type { PipelineContext } from './PipelineContext';

export interface IMiddleware {
  /**
   * Unique middleware identifier.
   */
  readonly name: string;

  /**
   * Execute middleware logic.
   *
   * Call next() to continue the pipeline.
   * Set a result on PipelineContext to short-circuit
   * the remaining pipeline when appropriate.
   */
  execute(
    context: PipelineContext,
    next: () => Promise<void>,
  ): Promise<void>;
}