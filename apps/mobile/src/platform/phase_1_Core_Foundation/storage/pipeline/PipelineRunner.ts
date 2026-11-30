
import { Pipeline } from './Pipeline';
import { PipelineContext } from './PipelineContext';
import { PipelineResult } from './PipelineResult';

export class PipelineRunner {
  constructor(
    private readonly pipeline: Pipeline,
  ) {}

  async run<TData = unknown, TResult = unknown>(
    context: PipelineContext<TData, TResult>,
    operation: () => Promise<TResult>,
  ): Promise<PipelineResult<TResult>> {
    context.clearResult();

    try {
      const middlewares = this.pipeline.getMiddlewares();

      let index = -1;

      const dispatch = async (i: number): Promise<void> => {
        if (i <= index) {
          throw new Error('next() called multiple times');
        }

        index = i;

        const middleware = middlewares[i];

        if (!middleware) {
          const result = await operation();

          context.setResult(result);

          return;
        }

        await middleware.execute(
          context,
          () => dispatch(i + 1),
        );
      };

      await dispatch(0);

      if (!context.hasResult()) {
        throw new Error(
          'Pipeline completed without producing an operation result.',
        );
      }

      return PipelineResult.success(
        context.getResult() as TResult,
      );
    } catch (error: unknown) {
      const normalizedError =
        error instanceof Error
          ? error
          : new Error(String(error));

      return PipelineResult.failure(normalizedError);
    }
  }
}
