
import type { DependencyContainer } from '../../dependency/DependencyContainer';
import type { ApiEngine } from '../ApiEngine';

import { ApiConfigurationValidator } from '../configuration/ApiConfigurationValidator';

import {
  registerApiDependencies,
  type ApiNetworkConfiguration,
} from '../di/registerApiDependencies';

import { ApiDependencyKey } from '../di/ApiDependencyKey';

import type { ApiConfiguration } from '../configuration/ApiConfiguration';

// --------------------------------------------------
// Runtime Options
// --------------------------------------------------

export interface ApiRuntimeOptions {
  readonly configuration: ApiConfiguration;
  readonly network: ApiNetworkConfiguration;
}

// --------------------------------------------------
// API Runtime
// --------------------------------------------------

export class ApiRuntime {
  private configured = false;

  constructor(
    private readonly container: DependencyContainer,
    private readonly engine: ApiEngine,
  ) {}

  // --------------------------------------------------
  // Initialize
  // --------------------------------------------------

  initialize(options: ApiRuntimeOptions): void {
    if (this.configured) {
      throw new Error(
        '[ApiRuntime] Runtime is already configured.',
      );
    }

    // 1. Validate configuration.

    ApiConfigurationValidator.validate(
      options.configuration,
    );

    // 2. Register API dependencies.

    registerApiDependencies(
      this.container,
      {
        configuration: options.configuration,
        network: options.network,
      },
    );

    // 3. Runtime uses the existing registered engine.
    // Engine lifecycle is managed by EngineRegister.

    this.configured = true;

    console.log('[ApiRuntime] configured');
  }

  // --------------------------------------------------
  // Get API Engine
  // --------------------------------------------------

  getEngine(): ApiEngine {
    this.ensureConfigured();

    return this.engine;
  }

  // --------------------------------------------------
  // Get API Client
  // --------------------------------------------------

  getApiClient() {
    this.ensureConfigured();

    return this.container.resolve(
      ApiDependencyKey.ApiClient,
    );
  }

  // --------------------------------------------------
  // Runtime State
  // --------------------------------------------------

  isInitialized(): boolean {
    return this.configured;
  }

  // --------------------------------------------------
  // Dispose
  // --------------------------------------------------

  dispose(): void {
    if (!this.configured) {
      return;
    }

    // EngineRegister owns engine disposal.
    // Runtime does not dispose the shared engine.

    this.configured = false;

    console.log('[ApiRuntime] disposed');
  }

  // --------------------------------------------------
  // Private Methods
  // --------------------------------------------------

  private ensureConfigured(): void {
    if (!this.configured) {
      throw new Error(
        '[ApiRuntime] Runtime is not configured.',
      );
    }
  }
}
