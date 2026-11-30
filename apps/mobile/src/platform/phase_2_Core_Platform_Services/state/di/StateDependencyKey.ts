import {
  DependencyKey,
} from '../../../phase_1_Core_Foundation/dependency/DependencyKey';

import {
  StateRegistry,
} from '../core/StateRegistry';

import {
  StateAdapterRegistry,
} from '../core/StateAdapterRegistry';

import {
  EffectAdapterRegistry,
} from '../registry/EffectAdapterRegistry';

import {
  StateEngine,
} from '../contracts/StateEngine';

import {
  CompatibilityChecker,
} from '../version/CompatibilityChecker';

import {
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