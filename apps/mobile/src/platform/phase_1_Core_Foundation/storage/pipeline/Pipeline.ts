import type { IMiddleware } from './IMiddleware';

export class Pipeline {
  private readonly middlewares: IMiddleware[] = [];

   /**
   * Register middleware in execution order.
   */
  use(middleware: IMiddleware): this {
    if (!middleware || !middleware.name) {
      throw new Error('Invalid pipeline middleware');
    }

    const exists = this.middlewares.some(
      item => item.name === middleware.name,
    );

    if (exists) {
      throw new Error(
        `Middleware "${middleware.name}" is already registered.`,
      );
    }

    this.middlewares.push(middleware);

    return this;
  }

  /**
   * Return a readonly snapshot of registered middleware.
   */
  getMiddlewares(): readonly IMiddleware[] {
    return [...this.middlewares];
  }

  /**
   * Remove all registered middleware.
   */
  clear(): void {
    this.middlewares.length = 0;
  }

  /**
   * Get the number of registered middleware.
   */
  size(): number {
    return this.middlewares.length;
  }
}