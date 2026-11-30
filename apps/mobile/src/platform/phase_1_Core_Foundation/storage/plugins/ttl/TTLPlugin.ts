
import { BasePlugin } from '../BasePlugin';

import { TTLManager } from './TTLManager';

import {
  createTTLConfig,
  type TTLConfig,
  type TTLConfigOverrides,
} from './TTLConfig';

export interface TTLPluginOptions {
  readonly name?: string;
  readonly config?: TTLConfigOverrides;
}

export class TTLPlugin extends BasePlugin {
  private readonly ttlManager: TTLManager;
  private readonly config: TTLConfig;

  private initialized = false;

  constructor(options: TTLPluginOptions = {}) {
    super({
      name: options.name ?? 'ttl',
      version: '1.0.0',
    });

    this.config = createTTLConfig(options.config);

    this.ttlManager = new TTLManager();
  }

  async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    if (!this.config.enabled) {
      return;
    }

    this.initialized = true;

    console.log('TTL Plugin Initialized');
  }

  async destroy(): Promise<void> {
    if (!this.initialized) {
      return;
    }

    this.ttlManager.clear();
    this.initialized = false;

    console.log('TTL Plugin Destroyed');
  }

  getManager(): TTLManager {
    return this.ttlManager;
  }

  getConfig(): TTLConfig {
    return this.config;
  }

  isEnabled(): boolean {
    return this.config.enabled;
  }
}
