/**
 * Default State Engine
 *
 * Main framework-independent implementation of StateEngine.
 *
 * Responsibilities:
 * - Initialize and dispose the engine
 * - Register state definitions
 * - Create state stores
 * - Read state
 * - Dispatch actions
 * - Execute effects
 * - Resolve compatible State Adapters
 * - Resolve compatible Effect Adapters
 *
 * The engine itself does NOT depend on:
 * - Redux
 * - Redux Saga
 * - React Context
 * - React
 * - Any concrete state-management library
 */

import {
  StateEngine,
} from '../contracts/StateEngine';

import {
  StateDefinition,
} from '../contracts/StateDefinition';

import {
  StateStore,
} from '../contracts/StateStore';

import {
  StateEffect,
  StateEffectContext,
} from '../contracts/StateEffect';

import {
  EffectAdapter,
} from '../contracts/EffectAdapter';

import {
  StateConfig,
} from '../config/StateConfig';

import {
  StateRegistry,
} from './StateRegistry';

import {
  StateAdapterRegistry,
} from '../registry/StateAdapterRegistry';

import {
  EffectAdapterRegistry,
} from '../registry/EffectAdapterRegistry';

import {
  StateAdapter,
} from '../contracts/StateAdapter';

import {
  StateEngineNotInitializedError,
} from '../errors/StateEngineNotInitializedError';

import {
  StateStoreNotFoundError,
} from '../errors/StateStoreNotFoundError';

import {
  StateAdapterError,
} from '../errors/StateAdapterError';

import {
  VersionResolver,
} from '../version/VersionResolver';


export class DefaultStateEngine
  implements StateEngine
{
  readonly name = 'state';

  private readonly config:
    StateConfig;

  private readonly stateRegistry:
    StateRegistry;

  private readonly stateAdapterRegistry:
    StateAdapterRegistry;

  private readonly effectAdapterRegistry:
    EffectAdapterRegistry;

  private readonly versionResolver:
    VersionResolver;

  private initialized = false;

  private selectedStateAdapter?:
    StateAdapter;

  private selectedEffectAdapter?:
    EffectAdapter;


  constructor(
    config: StateConfig,
    stateRegistry: StateRegistry,
    stateAdapterRegistry: StateAdapterRegistry,
    effectAdapterRegistry: EffectAdapterRegistry,
    versionResolver: VersionResolver,
  ) {
    if (!config) {
      throw new Error(
        '[DefaultStateEngine] State configuration is required.',
      );
    }

    if (!stateRegistry) {
      throw new Error(
        '[DefaultStateEngine] State registry is required.',
      );
    }

    if (!stateAdapterRegistry) {
      throw new Error(
        '[DefaultStateEngine] State adapter registry is required.',
      );
    }

    if (!effectAdapterRegistry) {
      throw new Error(
        '[DefaultStateEngine] Effect adapter registry is required.',
      );
    }

    if (!versionResolver) {
      throw new Error(
        '[DefaultStateEngine] Version resolver is required.',
      );
    }

    this.config =
      config;

    this.stateRegistry =
      stateRegistry;

    this.stateAdapterRegistry =
      stateAdapterRegistry;

    this.effectAdapterRegistry =
      effectAdapterRegistry;

    this.versionResolver =
      versionResolver;
  }


  /**
   * Initialize the State Engine.
   */
  async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    try {
      await this.initializeStateAdapters();

      await this.initializeEffectAdapters();

      this.initialized = true;
    } catch (error) {
      this.initialized = false;

      throw error;
    }
  }


  /**
   * Dispose the State Engine.
   */
  async dispose(): Promise<void> {
    if (!this.initialized) {
      return;
    }

    /*
     * Dispose state stores first.
     */
    const stores =
      this.stateRegistry.getStores();

    for (const store of stores) {
      try {
        store.dispose();
      } catch {
        // Continue disposing remaining stores.
      }
    }

    /*
     * Dispose effect adapters.
     */
    const effectAdapters =
      this.effectAdapterRegistry.getAll();

    for (const adapter of effectAdapters) {
      try {
        await adapter.dispose();
      } catch {
        // Continue disposing remaining adapters.
      }
    }

    /*
     * Dispose state adapters.
     */
    const stateAdapters =
      this.stateAdapterRegistry.getAll();

    for (const adapter of stateAdapters) {
      try {
        await adapter.dispose();
      } catch {
        // Continue disposing remaining adapters.
      }
    }

    this.selectedStateAdapter =
      undefined;

    this.selectedEffectAdapter =
      undefined;

    this.initialized = false;
  }


  /**
   * Check whether the engine is initialized.
   */
  isInitialized(): boolean {
    return this.initialized;
  }


  /**
   * Register a state definition.
   */
  registerState<TState = unknown>(
    definition: StateDefinition<TState>,
  ): void {
    this.ensureInitialized();

    this.stateRegistry.register(
      definition,
    );

    const adapter =
      this.getStateAdapter();

    if (
      !adapter.supports(definition)
    ) {
      this.stateRegistry.remove(
        definition.name,
      );

      throw new StateAdapterError(
        `State adapter "${adapter.name}" does not support state "${definition.name}".`,
        {
          adapterName:
            adapter.name,

          operation:
            'registerState',

          details: {
            stateName:
              definition.name,
          },
        },
      );
    }

    try {
      const store =
        adapter.createStore(
          definition,
        );

      this.stateRegistry.setStore(
        definition.name,
        store,
      );
    } catch (error) {
      this.stateRegistry.remove(
        definition.name,
      );

      if (
        error instanceof StateAdapterError
      ) {
        throw error;
      }

      throw new StateAdapterError(
        `Failed to create store for state "${definition.name}".`,
        {
          adapterName:
            adapter.name,

          operation:
            'createStore',

          cause:
            error,

          details: {
            stateName:
              definition.name,
          },
        },
      );
    }
  }


  /**
   * Register multiple state definitions.
   */
  registerStates(
    definitions: StateDefinition<any>[],
  ): void {
    this.ensureInitialized();

    if (!Array.isArray(definitions)) {
      throw new Error(
        '[DefaultStateEngine] State definitions must be an array.',
      );
    }

    for (const definition of definitions) {
      this.registerState(
        definition,
      );
    }
  }


  /**
   * Get a state store.
   */
  getStore<TState = unknown>(
    stateName: string,
  ): StateStore<TState> {
    this.ensureInitialized();

    if (
      !stateName ||
      typeof stateName !== 'string'
    ) {
      throw new StateStoreNotFoundError(
        stateName,
      );
    }

    const store =
      this.stateRegistry.getStore<TState>(
        stateName,
      );

    if (!store) {
      throw new StateStoreNotFoundError(
        stateName,
      );
    }

    return store;
  }


  /**
   * Check whether a state is registered.
   */
  hasState(
    stateName: string,
  ): boolean {
    this.ensureInitialized();

    return this.stateRegistry.has(
      stateName,
    );
  }


  /**
   * Dispatch an action to a state store.
   */
  dispatch<TPayload = unknown>(
    stateName: string,
    action: string,
    payload?: TPayload,
  ): void {
    this.ensureInitialized();

    const store =
      this.getStore(
        stateName,
      );

    const adapter =
      this.getStateAdapter();

    try {
      adapter.dispatch(
        store,
        action,
        payload,
      );
    } catch (error) {
      if (
        error instanceof StateAdapterError
      ) {
        throw error;
      }

      throw new StateAdapterError(
        `Failed to dispatch action "${action}" for state "${stateName}".`,
        {
          adapterName:
            adapter.name,

          operation:
            'dispatch',

          cause:
            error,

          details: {
            stateName,
            action,
          },
        },
      );
    }
  }


  /**
   * Get the current state.
   */
  getState<TState = unknown>(
    stateName: string,
  ): TState {
    this.ensureInitialized();

    const store =
      this.getStore<TState>(
        stateName,
      );

    return store.getState();
  }


  /**
   * Execute a StateEffect.
   */
  async runEffect<
    TPayload = unknown,
  >(
    effect: StateEffect<TPayload>,
    payload?: TPayload,
  ): Promise<unknown> {
    this.ensureInitialized();

    if (!effect) {
      throw new Error(
        '[DefaultStateEngine] State effect is required.',
      );
    }

    const adapter =
      this.getEffectAdapter();

    if (
      !adapter.supports(effect)
    ) {
      throw new StateAdapterError(
        `Effect adapter "${adapter.name}" does not support effect "${effect.name}".`,
        {
          adapterName:
            adapter.name,

          operation:
            'runEffect',

          details: {
            effectName:
              effect.name,
          },
        },
      );
    }

    const context =
      this.createEffectContext();

    try {
      return await adapter.execute(
        effect,
        payload as TPayload,
        context,
      );
    } catch (error) {
      if (
        error instanceof StateAdapterError
      ) {
        throw error;
      }

      throw new StateAdapterError(
        `Failed to execute effect "${effect.name}".`,
        {
          adapterName:
            adapter.name,

          operation:
            'executeEffect',

          cause:
            error,

          details: {
            effectName:
              effect.name,
          },
        },
      );
    }
  }


  /**
   * Get the selected state adapter.
   *
   * Selection is based on:
   * - Provider name
   * - Provider version
   * - Adapter metadata
   * - Compatibility rules
   * - Adapter priority
   */
  private getStateAdapter(): StateAdapter {
    if (
      this.selectedStateAdapter
    ) {
      return this.selectedStateAdapter;
    }

    const provider =
      this.getStateProvider();

    const registrations =
      this.stateAdapterRegistry
        .getAllRegistrations();

    if (
      registrations.length === 0
    ) {
      throw new StateAdapterError(
        'No state adapter is registered.',
        {
          operation:
            'resolveStateAdapter',
        },
      );
    }

    /*
     * If a provider version is configured,
     * use VersionResolver.
     */
    if (provider.version) {

      const candidates =
        registrations
          .filter(
            registration =>
              registration.metadata.provider ===
              provider.name &&
              registration.metadata.enabled !== false,
          )
          .map(
            registration => ({
              adapter:
                registration.adapter,

              metadata:
                registration.metadata,
            }),
          );

      if (candidates.length === 0) {
        throw new StateAdapterError(
          `No state adapter found for provider "${provider.name}".`,
          {
            operation:
              'resolveStateAdapter',

            details: {
              provider:
                provider.name,

              version:
                provider.version,
            },
          },
        );
      }

      const resolution =
        this.versionResolver.resolve(
          provider.name,
          provider.version,
          candidates,
        );

      if (
        !resolution.resolved ||
        !resolution.adapter
      ) {
        throw new StateAdapterError(
          resolution.reason ??
            `No compatible state adapter found for provider "${provider.name}" version "${provider.version}".`,
          {
            operation:
              'resolveStateAdapter',

            details: {
              provider:
                provider.name,

              version:
                provider.version,
            },
          },
        );
      }

      if (
        !resolution.adapter.isInitialized()
      ) {
        throw new StateAdapterError(
          `Resolved state adapter "${resolution.adapter.name}" is not initialized.`,
          {
            adapterName:
              resolution.adapter.name,

            operation:
              'resolveStateAdapter',

            details: {
              provider:
                provider.name,

              version:
                provider.version,
            },
          },
        );
      }

      this.selectedStateAdapter =
        resolution.adapter;

      return resolution.adapter;
    }


    /*
     * No version configured.
     *
     * Fall back to the adapter whose
     * name matches the configured provider.
     */
    const providerAdapters =
      registrations
        .filter(
          registration =>
            registration.adapter.name ===
            provider.name &&
            registration.metadata.enabled !== false,
        )
        .map(
          registration =>
            registration.adapter,
        );

    if (
      providerAdapters.length === 0
    ) {
      throw new StateAdapterError(
        `No state adapter found for provider "${provider.name}".`,
        {
          operation:
            'resolveStateAdapter',

          details: {
            provider:
              provider.name,
          },
        },
      );
    }

    const adapter =
      providerAdapters.find(
        item =>
          item.isInitialized(),
      );

    if (!adapter) {
      throw new StateAdapterError(
        `No initialized state adapter is available for provider "${provider.name}".`,
        {
          operation:
            'resolveStateAdapter',

          details: {
            provider:
              provider.name,
          },
        },
      );
    }

    this.selectedStateAdapter =
      adapter;

    return adapter;
  }


  /**
   * Get the selected effect adapter.
   *
   * Selection is based on:
   * - Provider name
   * - Provider version
   * - Adapter metadata
   * - Compatibility rules
   * - Adapter priority
   */
  private getEffectAdapter(): EffectAdapter {
    if (
      this.selectedEffectAdapter
    ) {
      return this.selectedEffectAdapter;
    }

    const provider =
      this.getEffectProvider();

    const registrations =
      this.effectAdapterRegistry
        .getAllRegistrations();

    if (
      registrations.length === 0
    ) {
      throw new StateAdapterError(
        'No effect adapter is registered.',
        {
          operation:
            'resolveEffectAdapter',
        },
      );
    }

    /*
     * If a provider version is configured,
     * use VersionResolver.
     */
    if (provider.version) {

      const candidates =
        registrations
          .filter(
            registration =>
              registration.metadata.provider ===
              provider.name &&
              registration.metadata.enabled !== false,
          )
          .map(
            registration => ({
              adapter:
                registration.adapter,

              metadata:
                registration.metadata,
            }),
          );

      if (candidates.length === 0) {
        throw new StateAdapterError(
          `No effect adapter found for provider "${provider.name}".`,
          {
            operation:
              'resolveEffectAdapter',

            details: {
              provider:
                provider.name,

              version:
                provider.version,
            },
          },
        );
      }

      const resolution =
        this.versionResolver.resolve(
          provider.name,
          provider.version,
          candidates,
        );

      if (
        !resolution.resolved ||
        !resolution.adapter
      ) {
        throw new StateAdapterError(
          resolution.reason ??
            `No compatible effect adapter found for provider "${provider.name}" version "${provider.version}".`,
          {
            operation:
              'resolveEffectAdapter',

            details: {
              provider:
                provider.name,

              version:
                provider.version,
            },
          },
        );
      }

      if (
        !resolution.adapter.isInitialized()
      ) {
        throw new StateAdapterError(
          `Resolved effect adapter "${resolution.adapter.name}" is not initialized.`,
          {
            adapterName:
              resolution.adapter.name,

            operation:
              'resolveEffectAdapter',

            details: {
              provider:
                provider.name,

              version:
                provider.version,
            },
          },
        );
      }

      this.selectedEffectAdapter =
        resolution.adapter;

      return resolution.adapter;
    }


    /*
     * No version configured.
     *
     * Fall back to the adapter whose
     * name matches the configured provider.
     */
    const providerAdapters =
      registrations
        .filter(
          registration =>
            registration.adapter.name ===
            provider.name &&
            registration.metadata.enabled !== false,
        )
        .map(
          registration =>
            registration.adapter,
        );

    if (
      providerAdapters.length === 0
    ) {
      throw new StateAdapterError(
        `No effect adapter found for provider "${provider.name}".`,
        {
          operation:
            'resolveEffectAdapter',

          details: {
            provider:
              provider.name,
          },
        },
      );
    }

    const adapter =
      providerAdapters.find(
        item =>
          item.isInitialized(),
      );

    if (!adapter) {
      throw new StateAdapterError(
        `No initialized effect adapter is available for provider "${provider.name}".`,
        {
          operation:
            'resolveEffectAdapter',

          details: {
            provider:
              provider.name,
          },
        },
      );
    }

    this.selectedEffectAdapter =
      adapter;

    return adapter;
  }


  /**
   * Get configured state provider.
   */
  private getStateProvider() {
    const providers =
      this.config.providers ?? [];

    const enabledProviders =
      providers.filter(
        provider =>
          provider.enabled !== false,
      );

    if (
      enabledProviders.length === 0
    ) {
      throw new StateAdapterError(
        'No enabled state provider is configured.',
        {
          operation:
            'resolveStateAdapter',
        },
      );
    }

    return enabledProviders
      .slice()
      .sort(
        (
          left,
          right,
        ) =>
          (right.priority ?? 0) -
          (left.priority ?? 0),
      )[0];
  }


  /**
   * Get configured effect provider.
   */
  private getEffectProvider() {
    const providers =
      this.config.effects ?? [];

    const enabledProviders =
      providers.filter(
        provider =>
          provider.enabled !== false,
      );

    if (
      enabledProviders.length === 0
    ) {
      throw new StateAdapterError(
        'No enabled effect provider is configured.',
        {
          operation:
            'resolveEffectAdapter',
        },
      );
    }

    return enabledProviders
      .slice()
      .sort(
        (
          left,
          right,
        ) =>
          (right.priority ?? 0) -
          (left.priority ?? 0),
      )[0];
  }


  /**
   * Initialize registered state adapters.
   */
  private async initializeStateAdapters(): Promise<void> {
    const adapters =
      this.stateAdapterRegistry.getAll();

    for (const adapter of adapters) {
      try {
        await adapter.initialize();
      } catch (error) {
        throw new StateAdapterError(
          `Failed to initialize state adapter "${adapter.name}".`,
          {
            adapterName:
              adapter.name,

            operation:
              'initialize',

            cause:
              error,
          },
        );
      }
    }
  }


  /**
   * Initialize registered effect adapters.
   */
  private async initializeEffectAdapters(): Promise<void> {
    const adapters =
      this.effectAdapterRegistry.getAll();

    for (const adapter of adapters) {
      try {
        await adapter.initialize();
      } catch (error) {
        throw new StateAdapterError(
          `Failed to initialize effect adapter "${adapter.name}".`,
          {
            adapterName:
              adapter.name,

            operation:
              'initialize',

            cause:
              error,
          },
        );
      }
    }
  }


  /**
   * Create the context supplied to effects.
   */
  private createEffectContext():
    StateEffectContext {
    return {
      getState: <TState = unknown>(
        stateName: string,
      ): TState => {
        return this.getState<TState>(
          stateName,
        );
      },

      dispatch: <
        TPayload = unknown,
      >(
        stateName: string,
        action: string,
        payload?: TPayload,
      ): void => {
        this.dispatch(
          stateName,
          action,
          payload,
        );
      },
    };
  }


  /**
   * Ensure the engine is initialized.
   */
  private ensureInitialized(): void {
    if (!this.initialized) {
      throw new StateEngineNotInitializedError();
    }
  }
}