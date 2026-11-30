
import type { IMiddleware } from './IMiddleware';
import type { PipelineContext } from './PipelineContext';

/**
 * Base class for middleware that executes before
 * the provider operation.
 */
export abstract class BeforeMiddleware implements IMiddleware {
  abstract readonly name: string;

  async execute(
    context: PipelineContext,
    next: () => Promise<void>,
  ): Promise<void> {
    await this.before(context);

    await next();
  }

  /**
   * Implement pre-operation logic in subclasses.
   */
  protected abstract before(
    context: PipelineContext,
  ): Promise<void>;
}
