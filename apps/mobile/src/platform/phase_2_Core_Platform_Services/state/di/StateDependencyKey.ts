import type {
  DependencyKey,
} from '../../../phase_1_Core_Foundation/dependency/DependencyKey';

import type {
  StateRegistry,
} from '../core/StateRegistry';

import type {
  StateAdapterRegistry,
} from '../registry/StateAdapterRegistry';

import type {
  EffectAdapterRegistry,
} from '../registry/EffectAdapterRegistry';

import type {
  StateEngine,
} from '../contracts/StateEngine';

import type {
  CompatibilityChecker,
} from '../version/CompatibilityChecker';

import type {
  VersionResolver,
} from '../version/VersionResolver';


export const StateDependencyKey = {

  // ----------------------------------------
  // Registries
  // ----------------------------------------

  StateRegistry:
    Symbol(
      'State.StateRegistry',
    ) as DependencyKey<StateRegistry>,

  StateAdapterRegistry:
    Symbol(
      'State.StateAdapterRegistry',
    ) as DependencyKey<StateAdapterRegistry>,

  EffectAdapterRegistry:
    Symbol(
      'State.EffectAdapterRegistry',
    ) as DependencyKey<EffectAdapterRegistry>,

  // ----------------------------------------
  // Version / Compatibility
  // ----------------------------------------

  CompatibilityChecker:
    Symbol(
      'State.CompatibilityChecker',
    ) as DependencyKey<CompatibilityChecker>,

  VersionResolver:
    Symbol(
      'State.VersionResolver',
    ) as DependencyKey<VersionResolver>,

  // ----------------------------------------
  // State Engine
  // ----------------------------------------

  StateEngine:
    Symbol(
      'State.StateEngine',
    ) as DependencyKey<StateEngine>,

} as const;