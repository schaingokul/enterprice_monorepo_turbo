import {
  DependencyContainer,
} from '../../../phase_1_Core_Foundation/dependency/DependencyContainer';

import {
  DefaultScreenRegistry,
  DefaultNavigatorRegistry,
  DefaultNavigationRegistry,
  NavigationTreeRegistry,
} from '../registry';

import {
  DefaultNavigationHistory,
} from '../services/NavigationHistory';

import {
  ReactNavigationAdapter,
} from '../adapters/ReactNavigationAdapter';

import {
  DynamicNavigationEngine,
} from '../services/DynamicNavigationEngine';
import type {
  DefaultNavigationEngine,
} from '../services/DefaultNavigationEngine';

import {
  NavigationConfigurationManager,
} from '../configuration/NavigationConfigurationManager';

import {
  NavigationUpdateTransaction,
} from '../configuration/NavigationUpdateTransaction';

import {
  NavigationCompatibilityChecker,
} from '../configuration/NavigationCompatibilityChecker';

import {
  ReactNavigationStateAdapter,
} from '../adapters/extensions/ReactNavigationStateAdapter';

import type {
  NavigationStateAdapter,
} from '../adapters/extensions/NavigationStateAdapter';

import type {
  ReconcilerNavigationState,
} from '../adapters/extensions/NavigationStateReconciler';

import {
  NavigationStateUpdateCoordinator,
} from '../adapters/extensions/NavigationStateUpdateCoordinator';

import {
  ReactNavigationRuntimePortImpl,
} from '../adapters/extensions/ReactNavigationRuntimePortImpl';

import {
  ReactNavigationRuntimeController,
} from '../adapters/extensions/ReactNavigationRuntimeController';

import {
  NavigationStateUpdateParticipant,
} from '../adapters/extensions/NavigationStateUpdateParticipant';

import {
  NavigationTreeRegistryUpdateParticipant,
} from '../registry/NavigationTreeRegistryUpdateParticipant';

import type {
  NavigationSecurityContextProvider,
} from '../security/NavigationSecurityContextProvider';

import {
  NavigationStatePersistence,
} from '../services/NavigationStatePersistence';

import {
  AsyncStorageNavigationStateAdapter,
} from '../adapters/AsyncStorageNavigationStateAdapter';

import {
  NavigationDependencyKey,
} from './NavigationDependencyKey';

import {
  NavigationPolicy,
  NavigationPolicyResolver,
  DefaultNavigationPolicy,
} from '../policies';

import {
  TransitionRegistry,
} from '../transitions/TransitionRegistry';

import {TransitionManager} from '../transitions/TransitionManager';

import {
  TransitionTreeResolver,
} from '../transitions/tree';
import { NavigationRuntimeStore } from '../runtime/NavigationRuntimeStore';
import { NavigationRuntimeAcknowledgement } from '../runtime/NavigationRuntimeAcknowledgement';


export function registerNavigationDependencies(
  container: DependencyContainer,
  options: {
    readonly rootNavigatorName: string;
    readonly securityContextProvider: NavigationSecurityContextProvider;
  },
): void {

  if (!options.rootNavigatorName.trim()) {
    throw new Error(
      '[registerNavigationDependencies] rootNavigatorName is required.',
    );
  }

  if (!options.securityContextProvider) {
    throw new Error(
      '[registerNavigationDependencies] securityContextProvider is required.',
    );
  }

  // ----------------------------------------
  // 1. Registries
  // ----------------------------------------

  const screenRegistry =
    new DefaultScreenRegistry();

  const navigatorRegistry =
    new DefaultNavigatorRegistry();

const navigationRegistry = new DefaultNavigationRegistry(
  screenRegistry,
);

  // ----------------------------------------
  // 2. Navigation Tree Registry
  // ----------------------------------------

  const treeRegistry =
    new NavigationTreeRegistry(
      screenRegistry,
      navigatorRegistry,
      navigationRegistry,
    );


  // ----------------------------------------
  // 3. Navigation History
  // ----------------------------------------

  const history =
    new DefaultNavigationHistory();


  // ----------------------------------------
  // 4. React Navigation Adapter
  // ----------------------------------------

  const adapter =
    new ReactNavigationAdapter();

  // ----------------------------------------
  // 5. Navigation Policy
  // ----------------------------------------

  const policyResolver =
    new NavigationPolicyResolver();

  const policy =
    new DefaultNavigationPolicy();

   // ========================================
  // 6. TRANSITION REGISTRY
  // ========================================

  const transitionRegistry =
    new TransitionRegistry();

  // ========================================
  // 7. TRANSITION TREE RESOLVER
  // ========================================

  const transitionTreeResolver =
    new TransitionTreeResolver(
      treeRegistry,
    );

    const navigationRuntimeStore =
  new NavigationRuntimeStore();

const navigationRuntimeAcknowledgement =
  new NavigationRuntimeAcknowledgement();

  const navigationStatePersistence =
    new NavigationStatePersistence(
      new AsyncStorageNavigationStateAdapter(),
    );

  // ========================================
  // 8. TRANSITION MANAGER
  // ========================================

  const transitionManager = new TransitionManager(
      transitionRegistry,
      transitionTreeResolver,
    );

  // ----------------------------------------
  // 6. Navigation Engine
  // ----------------------------------------

  const engineDependencies: ConstructorParameters<
    typeof DefaultNavigationEngine
  > = [
    navigationRegistry,
    navigatorRegistry,
    adapter,
    history,
    treeRegistry,
    policyResolver,
    policy,
    transitionManager,
    options.securityContextProvider,
  ];

  const configurationManager =
    new NavigationConfigurationManager();

  const stateAdapter =
    new ReactNavigationStateAdapter() as unknown as NavigationStateAdapter<
      ReconcilerNavigationState
    >;

  const stateCoordinator =
    new NavigationStateUpdateCoordinator(
      stateAdapter,
      new NavigationCompatibilityChecker(),
      { rootNavigatorName: options.rootNavigatorName },
    );

  const runtimePort = new ReactNavigationRuntimePortImpl(
    navigationRuntimeStore,
    navigationRuntimeAcknowledgement,
  );

  const runtimeController =
    new ReactNavigationRuntimeController(runtimePort);

  const stateUpdateParticipant =
    new NavigationStateUpdateParticipant(
      stateCoordinator,
      runtimeController,
    );

  const updateTransaction = new NavigationUpdateTransaction(
    configurationManager,
    [
      new NavigationTreeRegistryUpdateParticipant(treeRegistry),
      stateUpdateParticipant,
    ],
  );

  const engine = new DynamicNavigationEngine(
    engineDependencies,
    configurationManager,
    updateTransaction,
  );


  // ----------------------------------------
  // 6. Register dependencies
  // ----------------------------------------

  container.register(
    NavigationDependencyKey.ScreenRegistry,
    screenRegistry,
  );

  container.register(
    NavigationDependencyKey.NavigatorRegistry,
    navigatorRegistry,
  );

  container.register(
    NavigationDependencyKey.NavigationRegistry,
    navigationRegistry,
  );

  container.register(
    NavigationDependencyKey.NavigationTreeRegistry,
    treeRegistry,
  );

  container.register(
    NavigationDependencyKey.NavigationHistory,
    history,
  );

  container.register(
    NavigationDependencyKey.NavigationAdapter,
    adapter,
  );

  container.register(
    NavigationDependencyKey.NavigationPolicyResolver,
    policyResolver,
  );

  container.register(
    NavigationDependencyKey.NavigationPolicy,
    policy,
  );

  container.register(
    NavigationDependencyKey.SecurityContextProvider,
    options.securityContextProvider,
  );

  container.register(
    NavigationDependencyKey.TransitionRegistry,
    transitionRegistry,
  );

  container.register(
    NavigationDependencyKey.TransitionTreeResolver,
    transitionTreeResolver,
  );

  container.register(
    NavigationDependencyKey.TransitionManager,
    transitionManager,
  );

  container.register(
  NavigationDependencyKey.NavigationRuntimeStore,
  navigationRuntimeStore,
);

container.register(
  NavigationDependencyKey.NavigationRuntimeAcknowledgement,
  navigationRuntimeAcknowledgement,
);

  container.register(
    NavigationDependencyKey.NavigationStatePersistence,
    navigationStatePersistence,
  );

    // ========================================
    // 13. REGISTER NAVIGATION ENGINE
    // ========================================

  container.register(
    NavigationDependencyKey.NavigationEngine,
    engine,
  );
  
}
