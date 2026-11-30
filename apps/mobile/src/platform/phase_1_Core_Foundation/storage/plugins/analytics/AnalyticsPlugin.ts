import type { PluginRuntimeDependencies } from '../../foundation/config/PluginRuntimeDependencies';
import { BasePlugin } from '../BasePlugin';

import { MetricsCollector } from './MetricsCollector';

import { PerformanceTracker } from './PerformanceTracker';

export interface AnalyticsPluginOptions {
  readonly name?: string;
  readonly dependencies: PluginRuntimeDependencies;
}

export class AnalyticsPlugin extends BasePlugin {
  private readonly metrics: MetricsCollector;

  private readonly performance: PerformanceTracker;

  constructor(options: AnalyticsPluginOptions) {
    super({
      name: options.name ?? options.dependencies.pluginConfig.name,
      version: '1.0.0',
    });

    this.metrics = new MetricsCollector();

    this.performance = new PerformanceTracker();
  }

  async initialize(): Promise<void> {
    console.log('Analytics Plugin Initialized');
  }

  async destroy(): Promise<void> {
    this.performance.clear();

    this.metrics.reset();

    console.log('Analytics Plugin Destroyed');
  }

  getMetricsCollector(): MetricsCollector {
    return this.metrics;
  }

  getPerformanceTracker(): PerformanceTracker {
    return this.performance;
  }
}
