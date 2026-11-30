// import {
//   DependencyContainer,
// } from '../../../phase_1_Core_Foundation/dependency/DependencyContainer';

// import {
//   StateConfig,
// } from '../config/StateConfig';

// import {
//   StateRegistry,
// } from '../core/StateRegistry';

// import {
//   StateAdapterRegistry,
// } from '../core/StateAdapterRegistry';

// import {
//   EffectAdapterRegistry,
// } from '../registry/EffectAdapterRegistry';

// import {
//   CompatibilityChecker,
// } from '../version/CompatibilityChecker';

// import {
//   VersionResolver,
// } from '../version/VersionResolver';

// import {
//   DefaultStateEngine,
// } from '../core/DefaultStateEngine';

// import {
//   StateDependencyKey,
// } from './StateDependencyKey';

// import {
//   ReduxStateAdapter,
// } from '../adapters/redux/ReduxStateAdapter';

// import {
//   AdapterMetadata,
// } from '../version/AdapterMetadata';

// import {
//   parseVersionRange,
// } from '../version/VersionRange';


// export function registerStateDependencies(
//   container: DependencyContainer,
//   config: StateConfig,
// ): void {

//     console.log(
//     '[StateDI] ========================================',
//   );

//   console.log(
//     '[StateDI] registerStateDependencies START',
//   );
//     // ----------------------------------------
//   // 1. Validate
//   // ----------------------------------------

//   console.log(
//     '[StateDI] Validating container and config...',
//   );
//   if (!container) {
//     throw new Error(
//       '[StateDI] Dependency container is required.',
//     );
//   }

//   if (!config) {
//     throw new Error(
//       '[StateDI] State configuration is required.',
//     );
//   }

//     console.log(
//     '[StateDI] Container and config validation SUCCESS',
//   );

//   console.log(
//     '[StateDI] Config:',
//     config,
//   );

//   // ----------------------------------------
//   // 2. State Registry
//   // ----------------------------------------


//   console.log(
//     '[StateDI] Creating StateRegistry...',
//   );

//   const stateRegistry =
//     new StateRegistry();

//   console.log(
//       '[StateDI] StateRegistry created SUCCESS',
//     );

//   // ----------------------------------------
//   // 3. State Adapter Registry
//   // ----------------------------------------

//     console.log(
//     '[StateDI] Creating StateAdapterRegistry...',
//   );

//   const stateAdapterRegistry =
//     new StateAdapterRegistry();

//   console.log(
//     '[StateDI] StateAdapterRegistry created SUCCESS',
//   );

//  // ----------------------------------------
// // 4. Register Redux State Adapter
// // ----------------------------------------

// console.log(
//   '[StateDI] Creating ReduxStateAdapter...',
// );

// const reduxStateAdapter =
//   new ReduxStateAdapter();

// console.log(
//   '[StateDI] ReduxStateAdapter created SUCCESS',
// );

// const reduxMetadata: AdapterMetadata = {
//   id: reduxStateAdapter.name,
//   name: reduxStateAdapter.name,
//   type: 'state',
//   provider: 'redux',
//   adapterVersion: '1.0.0',
//   supportedVersions: [
//     parseVersionRange('>=5.0.0 <6.0.0'),
//   ],
//   priority: 100,
//   enabled: true,
//   description: 'Redux state management adapter',
// };

// console.log(
//   '[StateDI] Registering ReduxStateAdapter...',
// );

// stateAdapterRegistry.register(
//   reduxStateAdapter,
//   reduxMetadata,
// );

// console.log(
//   '[StateDI] ReduxStateAdapter registered SUCCESS',
// );

// console.log(
//   '[StateDI] Registered state adapters:',
//   stateAdapterRegistry.getAllMetadata(),
// );

//   // ----------------------------------------
//   // 4. Effect Adapter Registry
//   // ----------------------------------------

//   console.log(
//     '[StateDI] Creating EffectAdapterRegistry...',
//   );

//   const effectAdapterRegistry =
//     new EffectAdapterRegistry();

//   console.log(
//     '[StateDI] EffectAdapterRegistry created SUCCESS',
//   );

//   // ----------------------------------------
//   // 5. Compatibility Checker
//   // ----------------------------------------

//   console.log(
//     '[StateDI] Creating CompatibilityChecker...',
//   );

//   const compatibilityChecker =
//     new CompatibilityChecker(
//       config.compatibility,
//     );

//   console.log(
//     '[StateDI] CompatibilityChecker created SUCCESS',
//   );


//   // ----------------------------------------
//   // 6. Version Resolver
//   // ----------------------------------------

//   console.log(
//     '[StateDI] Creating VersionResolver...',
//   );

//   const versionResolver =
//     new VersionResolver(
//       compatibilityChecker,
//     );

//   console.log(
//     '[StateDI] VersionResolver created SUCCESS',
//   );

//   // ----------------------------------------
//   // 7. State Engine
//   // ----------------------------------------

//   console.log(
//     '[StateDI] Creating DefaultStateEngine...',
//   );

//   const stateEngine =
//     new DefaultStateEngine(
//       config,
//       stateRegistry,
//       stateAdapterRegistry,
//       effectAdapterRegistry,
//       versionResolver,
//     );

//   console.log(
//     '[StateDI] DefaultStateEngine created SUCCESS',
//   );

//   console.log(
//     '[StateDI] StateEngine initialized:',
//     stateEngine.isInitialized(),
//   );


//   // ----------------------------------------
//   // 8. Register State Registry
//   // ----------------------------------------

//   console.log(
//     '[StateDI] Registering StateRegistry...',
//   );

//   container.register(
//     StateDependencyKey.StateRegistry,
//     stateRegistry,
//   );

//   console.log(
//     '[StateDI] StateRegistry registered SUCCESS',
//   );


//   // ----------------------------------------
//   // 9. Register State Adapter Registry
//   // ----------------------------------------

//   console.log(
//     '[StateDI] Registering StateAdapterRegistry...',
//   );

//   container.register(
//     StateDependencyKey.StateAdapterRegistry,
//     stateAdapterRegistry,
//   );

//   console.log(
//     '[StateDI] StateAdapterRegistry registered SUCCESS',
//   );


//   // ----------------------------------------
//   // 10. Register Effect Adapter Registry
//   // ----------------------------------------

//   console.log(
//     '[StateDI] Registering EffectAdapterRegistry...',
//   );

//   container.register(
//     StateDependencyKey.EffectAdapterRegistry,
//     effectAdapterRegistry,
//   );

//   console.log(
//     '[StateDI] EffectAdapterRegistry registered SUCCESS',
//   );


//   // ----------------------------------------
//   // 11. Register Compatibility Checker
//   // ----------------------------------------

//   console.log(
//     '[StateDI] Registering CompatibilityChecker...',
//   );

//   container.register(
//     StateDependencyKey.CompatibilityChecker,
//     compatibilityChecker,
//   );

//   console.log(
//     '[StateDI] CompatibilityChecker registered SUCCESS',
//   );


//   // ----------------------------------------
//   // 12. Register Version Resolver
//   // ----------------------------------------

//   console.log(
//     '[StateDI] Registering VersionResolver...',
//   );

//   container.register(
//     StateDependencyKey.VersionResolver,
//     versionResolver,
//   );

//   console.log(
//     '[StateDI] VersionResolver registered SUCCESS',
//   );


//   // ----------------------------------------
//   // 13. Register State Engine
//   // ----------------------------------------

//     console.log(
//     '[StateDI] Registering StateEngine...',
//   );

//   container.register(
//     StateDependencyKey.StateEngine,
//     stateEngine,
//   );

//   console.log(
//     '[StateDI] StateEngine registered SUCCESS',
//   );

//   // ----------------------------------------
//   // 14. Verify
//   // ----------------------------------------

//   console.log(
//     '[StateDI] Verification:',
//   );

//   console.log(
//     '[StateDI] StateRegistry:',
//     container.has(
//       StateDependencyKey.StateRegistry,
//     ),
//   );

//   console.log(
//     '[StateDI] StateAdapterRegistry:',
//     container.has(
//       StateDependencyKey.StateAdapterRegistry,
//     ),
//   );

//   console.log(
//     '[StateDI] EffectAdapterRegistry:',
//     container.has(
//       StateDependencyKey.EffectAdapterRegistry,
//     ),
//   );

//   console.log(
//     '[StateDI] CompatibilityChecker:',
//     container.has(
//       StateDependencyKey.CompatibilityChecker,
//     ),
//   );

//   console.log(
//     '[StateDI] VersionResolver:',
//     container.has(
//       StateDependencyKey.VersionResolver,
//     ),
//   );

//   console.log(
//     '[StateDI] StateEngine:',
//     container.has(
//       StateDependencyKey.StateEngine,
//     ),
//   );

//   console.log(
//     '[StateDI] registerStateDependencies SUCCESS',
//   );

//   console.log(
//     '[StateDI] ========================================',
//   );
// }

import {
  DependencyContainer,
} from '../../../phase_1_Core_Foundation/dependency/DependencyContainer';

import {
  StateConfig,
} from '../config/StateConfig';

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

import {
  ReduxStateAdapter,
} from '../adapters/redux/ReduxStateAdapter';

import {
  ReduxV5Adapter,
} from '../adapters/redux/versions/ReduxV5Adapter';

import {
  AdapterMetadata,
} from '../version/AdapterMetadata';

import {
  parseVersionRange,
} from '../version/VersionRange';


export function registerStateDependencies(
  container: DependencyContainer,
  config: StateConfig,
): void {

  console.log(
    '[StateDI] ========================================',
  );

  console.log(
    '[StateDI] registerStateDependencies START',
  );

  // ----------------------------------------
  // 1. Validate
  // ----------------------------------------

  console.log(
    '[StateDI] Validating container and config...',
  );

  if (!container) {
    throw new Error(
      '[StateDI] Dependency container is required.',
    );
  }

  if (!config) {
    throw new Error(
      '[StateDI] State configuration is required.',
    );
  }

  console.log(
    '[StateDI] Container and config validation SUCCESS',
  );

  console.log(
    '[StateDI] Config:',
    config,
  );

  // ----------------------------------------
  // 2. State Registry
  // ----------------------------------------

  console.log(
    '[StateDI] Creating StateRegistry...',
  );

  const stateRegistry =
    new StateRegistry();

  console.log(
    '[StateDI] StateRegistry created SUCCESS',
  );

  // ----------------------------------------
  // 3. State Adapter Registry
  // ----------------------------------------

  console.log(
    '[StateDI] Creating StateAdapterRegistry...',
  );

  const stateAdapterRegistry =
    new StateAdapterRegistry();

  console.log(
    '[StateDI] StateAdapterRegistry created SUCCESS',
  );

  // ----------------------------------------
  // 4. Register Redux State Adapter
  // ----------------------------------------

  console.log(
    '[StateDI] Creating ReduxStateAdapter...',
  );

  const reduxStateAdapter =
    new ReduxStateAdapter();

  console.log(
    '[StateDI] ReduxStateAdapter created SUCCESS',
  );

  // ----------------------------------------
  // 4.1 Create Redux V5 Adapter
  // ----------------------------------------

  console.log(
    '[StateDI] Creating ReduxV5Adapter...',
  );

  const reduxV5Adapter =
    new ReduxV5Adapter();

  console.log(
    '[StateDI] ReduxV5Adapter created SUCCESS',
  );

  // ----------------------------------------
  // 4.2 Attach Redux V5 Adapter
  // ----------------------------------------

  console.log(
    '[StateDI] Attaching ReduxV5Adapter to ReduxStateAdapter...',
  );

  reduxStateAdapter.setVersionAdapter(
    reduxV5Adapter,
  );

  console.log(
    '[StateDI] ReduxV5Adapter attached SUCCESS',
  );

  // ----------------------------------------
  // 4.3 Redux Adapter Metadata
  // ----------------------------------------

  const reduxMetadata: AdapterMetadata = {
    id: reduxStateAdapter.name,

    name: reduxStateAdapter.name,

    type: 'state',

    provider: 'redux',

    adapterVersion: '1.0.0',

    supportedVersions: [
      parseVersionRange(
        '>=5.0.0 <6.0.0',
      ),
    ],

    priority: 100,

    enabled: true,

    description:
      'Redux state management adapter',
  };

  // ----------------------------------------
  // 4.4 Register Redux State Adapter
  // ----------------------------------------

  console.log(
    '[StateDI] Registering ReduxStateAdapter...',
  );

  stateAdapterRegistry.register(
    reduxStateAdapter,
    reduxMetadata,
  );

  console.log(
    '[StateDI] ReduxStateAdapter registered SUCCESS',
  );

  console.log(
    '[StateDI] Registered state adapters:',
    stateAdapterRegistry.getAllMetadata(),
  );

  // ----------------------------------------
  // 5. Effect Adapter Registry
  // ----------------------------------------

  console.log(
    '[StateDI] Creating EffectAdapterRegistry...',
  );

  const effectAdapterRegistry =
    new EffectAdapterRegistry();

  console.log(
    '[StateDI] EffectAdapterRegistry created SUCCESS',
  );

  // ----------------------------------------
  // 6. Compatibility Checker
  // ----------------------------------------

  console.log(
    '[StateDI] Creating CompatibilityChecker...',
  );

  const compatibilityChecker =
    new CompatibilityChecker(
      config.compatibility,
    );

  console.log(
    '[StateDI] CompatibilityChecker created SUCCESS',
  );

  // ----------------------------------------
  // 7. Version Resolver
  // ----------------------------------------

  console.log(
    '[StateDI] Creating VersionResolver...',
  );

  const versionResolver =
    new VersionResolver(
      compatibilityChecker,
    );

  console.log(
    '[StateDI] VersionResolver created SUCCESS',
  );

  // ----------------------------------------
  // 8. State Engine
  // ----------------------------------------

  console.log(
    '[StateDI] Creating DefaultStateEngine...',
  );

  const stateEngine =
    new DefaultStateEngine(
      config,
      stateRegistry,
      stateAdapterRegistry,
      effectAdapterRegistry,
      versionResolver,
    );

  console.log(
    '[StateDI] DefaultStateEngine created SUCCESS',
  );

  console.log(
    '[StateDI] StateEngine initialized:',
    stateEngine.isInitialized(),
  );

  // ----------------------------------------
  // 9. Register State Registry
  // ----------------------------------------

  console.log(
    '[StateDI] Registering StateRegistry...',
  );

  container.register(
    StateDependencyKey.StateRegistry,
    stateRegistry,
  );

  console.log(
    '[StateDI] StateRegistry registered SUCCESS',
  );

  // ----------------------------------------
  // 10. Register State Adapter Registry
  // ----------------------------------------

  console.log(
    '[StateDI] Registering StateAdapterRegistry...',
  );

  container.register(
    StateDependencyKey.StateAdapterRegistry,
    stateAdapterRegistry,
  );

  console.log(
    '[StateDI] StateAdapterRegistry registered SUCCESS',
  );

  // ----------------------------------------
  // 11. Register Effect Adapter Registry
  // ----------------------------------------

  console.log(
    '[StateDI] Registering EffectAdapterRegistry...',
  );

  container.register(
    StateDependencyKey.EffectAdapterRegistry,
    effectAdapterRegistry,
  );

  console.log(
    '[StateDI] EffectAdapterRegistry registered SUCCESS',
  );

  // ----------------------------------------
  // 12. Register Compatibility Checker
  // ----------------------------------------

  console.log(
    '[StateDI] Registering CompatibilityChecker...',
  );

  container.register(
    StateDependencyKey.CompatibilityChecker,
    compatibilityChecker,
  );

  console.log(
    '[StateDI] CompatibilityChecker registered SUCCESS',
  );

  // ----------------------------------------
  // 13. Register Version Resolver
  // ----------------------------------------

  console.log(
    '[StateDI] Registering VersionResolver...',
  );

  container.register(
    StateDependencyKey.VersionResolver,
    versionResolver,
  );

  console.log(
    '[StateDI] VersionResolver registered SUCCESS',
  );

  // ----------------------------------------
  // 14. Register State Engine
  // ----------------------------------------

  console.log(
    '[StateDI] Registering StateEngine...',
  );

  container.register(
    StateDependencyKey.StateEngine,
    stateEngine,
  );

  console.log(
    '[StateDI] StateEngine registered SUCCESS',
  );

  // ----------------------------------------
  // 15. Verify
  // ----------------------------------------

  console.log(
    '[StateDI] Verification:',
  );

  console.log(
    '[StateDI] StateRegistry:',
    container.has(
      StateDependencyKey.StateRegistry,
    ),
  );

  console.log(
    '[StateDI] StateAdapterRegistry:',
    container.has(
      StateDependencyKey.StateAdapterRegistry,
    ),
  );

  console.log(
    '[StateDI] EffectAdapterRegistry:',
    container.has(
      StateDependencyKey.EffectAdapterRegistry,
    ),
  );

  console.log(
    '[StateDI] CompatibilityChecker:',
    container.has(
      StateDependencyKey.CompatibilityChecker,
    ),
  );

  console.log(
    '[StateDI] VersionResolver:',
    container.has(
      StateDependencyKey.VersionResolver,
    ),
  );

  console.log(
    '[StateDI] StateEngine:',
    container.has(
      StateDependencyKey.StateEngine,
    ),
  );

  console.log(
    '[StateDI] registerStateDependencies SUCCESS',
  );

  console.log(
    '[StateDI] ========================================',
  );
}