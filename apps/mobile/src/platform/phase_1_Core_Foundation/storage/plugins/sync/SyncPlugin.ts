import { PluginRuntimeDependencies } from '../../foundation/config/PluginRuntimeDependencies';
import { BasePlugin } from '../BasePlugin';

import { SyncManager } from './SyncManager';

export interface SyncPluginOptions {
  readonly name?: string;
  readonly dependencies: PluginRuntimeDependencies;
}

export class SyncPlugin extends BasePlugin {
  private readonly syncManager: SyncManager;

  constructor(options: SyncPluginOptions) {
    super({
      name: options.name ??  options.dependencies.pluginConfig.name,
      version: '1.0.0',
    });

    this.syncManager = new SyncManager();
  }

  async initialize(): Promise<void> {
    console.log('Sync Plugin Initialized');
  }

  async destroy(): Promise<void> {
    this.syncManager.clear();

    console.log('Sync Plugin Destroyed');
  }

  getManager(): SyncManager {
    return this.syncManager;
  }
}
