
import type { IMiddleware } from './IMiddleware';
import type { PipelineContext } from './PipelineContext';

/**
 * Base class for middleware that executes after
 * the provider operation.
 */
export abstract class AfterMiddleware implements IMiddleware {
  abstract readonly name: string;

  async execute(
    context: PipelineContext,
    next: () => Promise<void>,
  ): Promise<void> {
    await next();

    await this.after(context);
  }

  /**
   * Implement post-operation logic in subclasses.
   */
  protected abstract after(
    context: PipelineContext,
  ): Promise<void>;
}
