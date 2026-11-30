
import type { EventType } from '../foundation/types';
import type { IStoragePlugin } from '../foundation/interfaces/IStoragePlugin';
import type { IMiddleware } from './IMiddleware';
import type { PipelineContext } from './PipelineContext';

export class PluginHookMiddleware implements IMiddleware {
  readonly name: string;

  constructor(
    private readonly plugin: IStoragePlugin,
    private readonly event: EventType,
  ) {
    this.name = `plugin-hook:${plugin.name}:${event}`;
  }

  async execute(
    context: PipelineContext,
    next: () => Promise<void>,
  ): Promise<void> {
    await this.plugin.beforeOperation(
      this.event,
      context.data,
    );

    await next();

    await this.plugin.afterOperation(
      this.event,
      context.data,
    );
  }
}
