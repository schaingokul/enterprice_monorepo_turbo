
import {
  DependencyContainer,
} from '../../../phase_1_Core_Foundation/dependency/DependencyContainer';

import type {
  DependencyKey,
} from '../../../phase_1_Core_Foundation/dependency/DependencyKey';

import type {
  StateConfig,
} from '../config/StateConfig';

import type {
  StateAdapter,
} from '../contracts/StateAdapter';

import type {
  EffectAdapter,
} from '../contracts/EffectAdapter';

import {
  StateRegistry,
} from '../core/StateRegistry';

// Import through core so it matches the type used by
// DefaultStateEngine and StateDependencyKey.
import {
  StateAdapterRegistry,
} from '../registry/StateAdapterRegistry';

import {
  EffectAdapterRegistry,
} from '../registry/EffectAdapterRegistry';

import {
  CompatibilityChecker,
} from '../version/CompatibilityChecker';

import {
  VersionResolver,
} from '../version/VersionResolver';

import {
  DefaultStateEngine,
} from '../core/DefaultStateEngine';

import {
  StateDependencyKey,
} from './StateDependencyKey';

import type {
  AdapterMetadata,
} from '../version/AdapterMetadata';

import type { EngineRegister } from '../../../engineRegister/EngineRegister';


// ======================================================
// 1. ADAPTER REGISTRATION CONTRACTS
// ======================================================

export interface StateAdapterRegistration {
  readonly adapter: StateAdapter;
  readonly metadata: AdapterMetadata;
}

export interface EffectAdapterRegistration {
  readonly adapter: EffectAdapter;
  readonly metadata: AdapterMetadata;
}

export interface StateDependencyAdapters {
  readonly stateAdapters:
    readonly StateAdapterRegistration[];

  readonly effectAdapters:
    readonly EffectAdapterRegistration[];
}


// ======================================================
// 2. STATE DEPENDENCY REGISTRATION
// ======================================================

export function registerStateDependencies(
  container: DependencyContainer,
   engineRegister: EngineRegister,
  config: StateConfig,
  adapters: StateDependencyAdapters,
 
): void {

  // --------------------------------------------------
  // STEP 1: VALIDATE INPUTS
  // --------------------------------------------------

  if (!container) {
    throw new Error(
      '[StateDI] DependencyContainer is required.',
    );
  }

  if (!config) {
    throw new Error(
      '[StateDI] StateConfig is required.',
    );
  }

  if (!Array.isArray(config.providers)) {
    throw new Error(
      '[StateDI] State provider configuration must be an array.',
    );
  }

  if (
    config.effects !== undefined &&
    !Array.isArray(config.effects)
  ) {
    throw new Error(
      '[StateDI] Effect configuration must be an array.',
    );
  }

  if (!adapters) {
    throw new Error(
      '[StateDI] Adapter registrations are required.',
    );
  }

  if (
    !Array.isArray(adapters.stateAdapters) ||
    !Array.isArray(adapters.effectAdapters)
  ) {
    throw new Error(
      '[StateDI] State and effect adapter arrays are required.',
    );
  }


  // --------------------------------------------------
  // STEP 2: PREVENT DUPLICATE DEPENDENCY REGISTRATION
  // --------------------------------------------------

  const alreadyRegistered =
    container.has(StateDependencyKey.StateRegistry) ||
    container.has(StateDependencyKey.StateAdapterRegistry) ||
    container.has(StateDependencyKey.EffectAdapterRegistry) ||
    container.has(StateDependencyKey.CompatibilityChecker) ||
    container.has(StateDependencyKey.VersionResolver) ||
    container.has(StateDependencyKey.StateEngine);

  if (alreadyRegistered) {
    throw new Error(
      '[StateDI] State dependencies are already registered.',
    );
  }


  // --------------------------------------------------
  // STEP 3: CREATE STATE REGISTRY
  // --------------------------------------------------

  const stateRegistry =
    new StateRegistry();


  // --------------------------------------------------
  // STEP 4: CREATE STATE ADAPTER REGISTRY
  // --------------------------------------------------

  const stateAdapterRegistry =
    new StateAdapterRegistry();


  // --------------------------------------------------
  // STEP 5: REGISTER APPLICATION-SUPPLIED STATE ADAPTERS
  // --------------------------------------------------

  for (const registration of adapters.stateAdapters) {

    const { adapter, metadata } = registration;

    if (!adapter || !metadata) {
      throw new Error(
        '[StateDI] Invalid state adapter registration.',
      );
    }

    if (metadata.type !== 'state') {
      throw new Error(
        `[StateDI] Adapter "${metadata.name}" must have type "state".`,
      );
    }

    if (metadata.id !== adapter.name) {
      throw new Error(
        `[StateDI] Adapter metadata ID "${metadata.id}" does not match adapter name "${adapter.name}".`,
      );
    }

    const providerConfig =
      config.providers.find(
        provider =>
          provider.name === metadata.provider,
      );

    if (!providerConfig) {

      if (config.strict !== false) {
        throw new Error(
          `[StateDI] No configuration found for provider "${metadata.provider}".`,
        );
      }

      continue;
    }

    // Ignore disabled providers.
    if (
      providerConfig.enabled === false ||
      metadata.enabled === false
    ) {
      continue;
    }

    stateAdapterRegistry.register(
      adapter,
      {
        ...metadata,

        priority:
          providerConfig.priority ??
          metadata.priority,
      },
    );
  }


  // --------------------------------------------------
  // STEP 6: VALIDATE CONFIGURED STATE PROVIDERS
  // --------------------------------------------------

  if (config.strict !== false) {

    const enabledProviders =
      config.providers.filter(
        provider =>
          provider.enabled !== false,
      );

    const registeredStateMetadata =
      stateAdapterRegistry.getAllMetadata();

    for (const provider of enabledProviders) {

      const adapterExists =
        registeredStateMetadata.some(
          metadata =>
            metadata.provider === provider.name,
        );

      if (!adapterExists) {
        throw new Error(
          `[StateDI] No registered adapter found for provider "${provider.name}".`,
        );
      }
    }
  }


  // --------------------------------------------------
  // STEP 7: CREATE EFFECT ADAPTER REGISTRY
  // --------------------------------------------------

  const effectAdapterRegistry =
    new EffectAdapterRegistry();


  // --------------------------------------------------
  // STEP 8: REGISTER APPLICATION-SUPPLIED EFFECT ADAPTERS
  // --------------------------------------------------

  for (const registration of adapters.effectAdapters) {

    const { adapter, metadata } = registration;

    if (!adapter || !metadata) {
      throw new Error(
        '[StateDI] Invalid effect adapter registration.',
      );
    }

    if (metadata.type !== 'effect') {
      throw new Error(
        `[StateDI] Adapter "${metadata.name}" must have type "effect".`,
      );
    }

    if (metadata.id !== adapter.name) {
      throw new Error(
        `[StateDI] Effect adapter metadata ID "${metadata.id}" does not match adapter name "${adapter.name}".`,
      );
    }

    const effectConfig =
      config.effects?.find(
        effect =>
          effect.name === metadata.provider,
      );

    if (!effectConfig) {

      if (config.strict !== false) {
        throw new Error(
          `[StateDI] No configuration found for effect provider "${metadata.provider}".`,
        );
      }

      continue;
    }

    // Ignore disabled effects.
    if (
      effectConfig.enabled === false ||
      metadata.enabled === false
    ) {
      continue;
    }

    effectAdapterRegistry.register(
      adapter,
      {
        ...metadata,

        priority:
          effectConfig.priority ??
          metadata.priority,
      },
    );
  }


  // --------------------------------------------------
  // STEP 9: VALIDATE CONFIGURED EFFECT PROVIDERS
  // --------------------------------------------------

  if (config.strict !== false) {

    const enabledEffects =
      (config.effects ?? []).filter(
        effect =>
          effect.enabled !== false,
      );

    const registeredEffectMetadata =
      effectAdapterRegistry.getAllMetadata();

    for (const effect of enabledEffects) {

      const adapterExists =
        registeredEffectMetadata.some(
          metadata =>
            metadata.provider === effect.name,
        );

      if (!adapterExists) {
        throw new Error(
          `[StateDI] No registered adapter found for effect provider "${effect.name}".`,
        );
      }
    }
  }

  if (!engineRegister) {
    throw new Error(
      '[StateDI] EngineRegister is required.',
    );
  }

  // --------------------------------------------------
  // STEP 10: CREATE COMPATIBILITY CHECKER
  // --------------------------------------------------

  const compatibilityChecker =
    new CompatibilityChecker(
      config.compatibility,
    );


  // --------------------------------------------------
  // STEP 11: CREATE VERSION RESOLVER
  // --------------------------------------------------

  const versionResolver =
    new VersionResolver(
      compatibilityChecker,
    );


  // --------------------------------------------------
  // STEP 12: CREATE STATE ENGINE
  // --------------------------------------------------

  const stateEngine =
    new DefaultStateEngine(
      config,
      stateRegistry,
      stateAdapterRegistry,
      effectAdapterRegistry,
      versionResolver,
    );

    // engineRegister.register(stateEngine);

  // --------------------------------------------------
  // STEP 13: REGISTER DEPENDENCIES
  // --------------------------------------------------

  // Each rollback closure captures its own correctly
  // typed DependencyKey. No union-key type assertion
  // or any is required.

  const rollbackActions: Array<() => void> = [];

  const registerDependency = <T>(
    key: DependencyKey<T>,
    dependency: T,
  ): void => {

    container.register(
      key,
      dependency,
    );

    rollbackActions.push(() => {
      container.remove(key);
    });
  };


  try {

    // State Registry
    registerDependency(
      StateDependencyKey.StateRegistry,
      stateRegistry,
    );

    // State Adapter Registry
    registerDependency(
      StateDependencyKey.StateAdapterRegistry,
      stateAdapterRegistry,
    );

    // Effect Adapter Registry
    registerDependency(
      StateDependencyKey.EffectAdapterRegistry,
      effectAdapterRegistry,
    );

    // Compatibility Checker
    registerDependency(
      StateDependencyKey.CompatibilityChecker,
      compatibilityChecker,
    );

    // Version Resolver
    registerDependency(
      StateDependencyKey.VersionResolver,
      versionResolver,
    );

    // State Engine
    registerDependency(
      StateDependencyKey.StateEngine,
      stateEngine,
    );


    // ------------------------------------------------
    // STEP 14: VERIFY DEPENDENCY REGISTRATION
    // ------------------------------------------------

    const registrationVerified =
      container.has(StateDependencyKey.StateRegistry) &&
      container.has(StateDependencyKey.StateAdapterRegistry) &&
      container.has(StateDependencyKey.EffectAdapterRegistry) &&
      container.has(StateDependencyKey.CompatibilityChecker) &&
      container.has(StateDependencyKey.VersionResolver) &&
      container.has(StateDependencyKey.StateEngine);

    if (!registrationVerified) {
      throw new Error(
        '[StateDI] State dependency registration verification failed.',
      );
    }

    // ------------------------------------------------
    // STEP 15: REGISTER ENGINE WITH PLATFORM
    // ------------------------------------------------

    // Register the same instance already registered
    // in DependencyContainer.
    //
    // This is the final registration operation.
    // If it fails, the catch block rolls back DI.

    engineRegister.register(stateEngine);

    // Roll back only the engine registered by this function.
    rollbackActions.push(() => {
      engineRegister.unregister(stateEngine.name);
    });

  } catch (error) {

    // Roll back in reverse registration order.
    for (const rollback of rollbackActions.reverse()) {
      rollback();
    }

    throw error;
  }
}
