
// plugins/BasePlugin.ts

import type {
  EventType,
  IStoragePlugin,
} from '../foundation';

export interface PluginContext {
  readonly name: string;
  readonly version?: string;
}

export abstract class BasePlugin implements IStoragePlugin {
  protected readonly context: PluginContext;

  constructor(context: PluginContext) {
    if (!context.name || context.name.trim() !== context.name) {
      throw new Error(
        'Plugin name must be a non-empty string without surrounding whitespace',
      );
    }

    this.context = Object.freeze({ ...context });
  }

  /**
   * Configured plugin instance identity.
   * Example: hrms-cache, hrms-encryption.
   */
  get name(): string {
    return this.context.name;
  }

  abstract initialize(): Promise<void>;

  abstract destroy(): Promise<void>;

  /**
   * Default operation hook.
   * Plugins can override this when they need before-operation behavior.
   */
  async beforeOperation(
    _event: EventType,
    _payload?: unknown,
  ): Promise<void> {
    // Default: no operation-specific behavior.
  }

  /**
   * Default operation hook.
   * Plugins can override this when they need after-operation behavior.
   */
  async afterOperation(
    _event: EventType,
    _payload?: unknown,
  ): Promise<void> {
    // Default: no operation-specific behavior.
  }

  getName(): string {
    return this.name;
  }

  getVersion(): string | undefined {
    return this.context.version;
  }
}
