# Navigation architecture

This module builds the application's navigation tree, exposes navigation operations to screens, and adapts those operations to React Navigation. It also coordinates validated, versioned updates to the tree while preserving compatible navigation state.

Architecture rules for future changes are in [AGENTS.md](./AGENTS.md).

Reusable AI-agent guidance, folder responsibilities, task skills, and the planned MCP tool boundary are documented in [agent/README.md](./agent/README.md). The original README and AGENTS guidance was copied to [agent/backups](./agent/backups/) before these additions.

## Runtime flow

```mermaid
flowchart TD
  A[PlatformBootstrap] --> B[configureNavigation]
  B --> C[registerNavigationDependencies]
  C --> D[DynamicNavigationEngine]
  C --> E[Registries, adapter, rules, transitions]
  C --> F[Configuration transaction and runtime participants]
  C --> G[Runtime store, acknowledgement, app security provider]
  D --> H[AppNavigationProvider]
  H --> I[NavigationProvider]
  I --> J[engine.initialize initial tree]
  J --> K[Validate tree, register indexes, initialize adapter]
  I --> L[React Navigation NavigationContainer]
  L --> M[NavigationRenderer]
  M --> N[RootBuilder and navigator builders]
  N --> O[Rendered navigators and screens]
  O --> P[Screen calls useNavigationEngine]
  P --> Q[Engine: lookup, policy, guards, transitions]
  Q --> R[ReactNavigationAdapter and navigationRef]
  R --> L
  L --> S[Provider saves state and reports readiness]
```

## Startup and rendering

1. `PlatformBootstrap` invokes `configureNavigation()` before platform initialization.
2. `configureNavigation()` supplies the app's root navigator name and `AppNavigationSecurityProvider` to `registerNavigationDependencies()`.
3. The registration function builds the navigation registries, `ReactNavigationAdapter`, policy and rule chain, transition services, runtime store and acknowledgement service, configuration manager, and update participants. It registers a `DynamicNavigationEngine`, which extends `DefaultNavigationEngine`.
4. `AppNavigationProvider` resolves the engine and runtime objects and passes them with `appNavigationRootTree` to `NavigationProvider`.
5. `DynamicNavigationEngine` validates the initial tree before any registry or adapter side effect, initializes the default engine behavior, then creates the first configuration snapshot. The default engine registers the tree and initializes the adapter.
6. `NavigationProvider` initializes the runtime store at version `1`, then renders React Navigation's `NavigationContainer` with the tree's linking configuration.
7. `NavigationRenderer` passes the active tree to `RootBuilder`; navigator builders recursively render the configured screens and navigators.

The provider keeps the initial tree in a ref and subscribes to `NavigationRuntimeStore` with `useSyncExternalStore`. After a runtime transaction publishes another tree, that snapshot becomes the rendered tree. Once React commits it, a layout effect sends the matching transaction/version acknowledgement.

## HRMS drawer and tab navigation flow

The application owns route composition and HRMS drawer UI in `src/hrms_app/navigation/`. The root remains the required `stack`; its `HRMSDrawer` child is composed in `stacks/mainDrawerNavigator.ts`. The drawer's `Dashboard` item embeds `MainTabs`, while `Attendance`, `Finance`, and `Profile` map to their app screens. `drawer/HRMSDrawerContent.tsx` provides the logo mark, curved rail, icons, selected route styling, and footer; its visual tokens live beside it in `drawer/HRMSDrawerContent.styles.ts`.

```mermaid
flowchart TD
  A[appNavigationRootTree: HRMSRoot stack] --> B[HRMSDrawer drawer]
  B --> C[Dashboard drawer item]
  C --> D[MainTabs tab navigator]
  D --> E[TabBuilder]
  E --> F[TabBarRenderer selects presentation]
  B --> G[Attendance]
  B --> H[Finance]
  B --> I[Profile]
  J[AppProviders] --> K[NavigationProvider]
  K --> L[NavigationRenderer]
  L --> M[RootBuilder]
  M --> A
```

At runtime, `AppProviders` resolves the engine and supplies `appNavigationRootTree` to the sole active `NavigationProvider`. After login, the screen requests `HRMSDrawer` with `MainTabs/Home` as its nested target. `RootBuilder` renders the stack, `NavigatorBuilder` dispatches `HRMSDrawer` to `DrawerBuilder`, and `DrawerBuilder` mounts the app-supplied custom content while rendering each configured child as a drawer route. Opening/closing gestures remain drawer UI actions. Selecting a drawer item emits `drawerItemPress`; `MainTabs` uses engine `navigate()` to enter its nested tab navigator, while drawer-owned screens use engine `jumpTo()`. Selecting a tab emits `tabPress` and calls engine `navigate()`. These requests pass through route lookup, policy rules, guards, `TransitionManager`, and `ReactNavigationAdapter`. `NavigationTargetResolver` maps the globally unique route name to its nested route chain; the adapter builds the nested React Navigation target or dispatches a drawer jump to the owning drawer state. Legacy `subTabs` are registered and validated as routes so they receive the same policy and guard checks. All routes remain under the single container and shared persistence.

`TabBuilder` owns tab route composition. `TabBarRenderer` uses `navigator.tabBar.presentation` to select either the shared `TabBar` or the controlled `CustomTabBar` visual presentation. Both receive route-derived items and press callbacks from `ReactNavigationTabBarAdapter`; `CustomTabBar` does not own route state or call React Navigation. `MainTabs` selects it with `tabBar: { visible: true, presentation: 'custom', mode: 'floating' }`.

The modal builder uses `ModalOptionsMapper` to convert the framework-neutral `NavigationOptions.modal` contract into native-stack screen options. When a modal navigator is mounted as a child of the root stack, `StackBuilder` also applies the modal screen's presentation, animation, and gesture settings to the root stack route so that the nested navigator presents over the existing app. This keeps React Navigation option types inside the builder boundary and removes the previous casts. Shared title and header settings continue to use the common navigation options.

### Drawer verification plan

1. Run the focused route-configuration test: `npm test -- --runInBand --watchman=false --runTestsByPath src/hrms_app/navigation/__tests__/mainDrawerNavigator.test.ts`.
2. On iOS and Android, launch the app and confirm the Home header button or edge-swipe opens the reference-style menu with Dashboard, Attendance, Finance, and Profile, icons, and a red active-route treatment.
3. Select each drawer item and confirm the expected screen appears; return to Home and confirm the shared bottom TabBar still switches among the configured tabs.
4. Open the drawer from a tab screen, choose a non-tab item, then return to Home and confirm route state remains within the single root container.
5. For state regression coverage, run the focused persistence and tree-compatibility tests listed in `navigation/services/__tests__` and `navigation/state/__tests__`.

The configuration test checks drawer composition and labels. Device checks are still needed for drawer gestures, native header behavior, and the custom TabBar's visual/safe-area behavior.

### ChatProfileStack transition flow

The Design Lab opens `ChatScreen` through `NavigationEngine.navigate()`, so the request reaches route lookup, policy/guard evaluation, and the configured screen transition. `ChatScreen` uses its own entrance template for the visual layout and keeps that template in a resting state while the navigation transition runs, avoiding two entrance animations on the same route. `useEngineBackNavigation` intercepts route removal, waits for the optional screen exit, then calls `NavigationEngine.goBack()` once; this keeps the engine history aligned with the native stack. `CustomTransitionDemoScreen` uses the same hook without an extra exit animation. On returning to ChatScreen, its content is reset to its resting state while the navigation controller handles the entrance.

## Screen navigation request

Screens obtain the engine with `useNavigationEngine()` from `providers/NavigationProvider.tsx` and call operations such as `navigate(routeName, params)`. Drawer and tab UI use the same context, so route selection cannot skip the engine pipeline.

1. `DefaultNavigationEngine` resolves the route and asks `NavigationTargetResolver` for its unique nested route chain.
2. `NavigationPolicyResolver` retrieves the route's policy configuration. The engine asks the injected security provider for the current authenticated state, roles, and permissions.
3. `DefaultNavigationPolicy` runs its ordered rules: route enabled, authentication, role, and permission. The first denial stops the request. The engine then runs route guards.
4. For an allowed request, the engine resolves transition metadata and asks `TransitionManager` to coordinate the outgoing transition, route action, and incoming transition.
5. `ReactNavigationAdapter` performs `navigate()` with the nested route chain or `jumpTo()` against the drawer state key through the shared `navigationRef`. The engine records history and returns a structured result.

The provider owns the `NavigationContainer` lifecycle, calls `engine.setReady(true)` from `onReady`, and marks it unready on cleanup. The adapter owns the bridge from engine operations to React Navigation. State changes flow back through the provider into `NavigationStatePersistence`.

## Folder-by-folder responsibilities and patterns

| Folder | Responsibility and communication | Pattern / SOLID role |
| --- | --- | --- |
| Module root | Public exports and `NavigationContainer.tsx`, a linking-aware container wrapper. The app currently owns the container in `providers/NavigationProvider.tsx`. | Public facade. Keep a single active container owner. |
| `models/` | Navigation tree, navigator/screen nodes, request/context, decisions, and tab configuration shared across the engine, builders, and adapters. | Domain/configuration models. |
| `types/` | Route names, route params, and navigation configuration types. | Small compile-time contracts; interface segregation. |
| `engine/` | `NavigationEngine` contract consumed by providers and screens. | Dependency inversion. |
| `services/` | Default engine orchestration, dynamic tree updates, history, navigation ref, and the persistence service that restores a saved route tree before the container mounts. | Application services and facade. Keep storage behind the persistence adapter. |
| `providers/` | Initialize the engine, expose engine context, subscribe to runtime snapshots, own the React Navigation container, render the active tree, and acknowledge committed renders. `DynamicNavigationProvider` is an alternate path; the app uses `NavigationProvider`. | Context provider and external-store observer. |
| `builders/` | Convert the navigation tree into React Navigation navigator and screen components. `RootBuilder` enforces the stack-root requirement; `StackBuilder` maps modal child-screen presentation to its root stack route; `ScreenBuilder` maps screen nodes to transition-aware screen components; `TransitionScreenComponent` wraps opted-in screens. `ModalOptionsMapper` translates typed modal configuration at the native-stack boundary. `builders/tab/` separates tab route selection/visibility logic from tab-bar rendering. | Builder and type-based factory/dispatch. Keep route composition separate from UI rendering. |
| `registry/` | Register and look up screens, navigators, routes, and trees. `NavigationTargetResolver` resolves a unique route name to the nested path needed by the adapter. `NavigationTreeRegistryUpdateParticipant` updates indexes in a dynamic transaction and restores them on rollback. | Registry, route resolver, and transaction participant. Names are unique within the active tree because lookup is name-based. |
| `adapters/` | `ReactNavigationAdapter` translates engine commands to React Navigation; the tab bar adapter translates tab operations. | Adapter isolates the engine from its UI framework. |
| `adapters/extensions/` | Inspect and snapshot state; coordinate compatibility and reconciliation; control the runtime port; participate in tree-update transactions. The React runtime port publishes a tree, waits for provider acknowledgement, applies the reconciled state with public `resetRoot`, and restores state during rollback. | Ports/adapters, memento snapshots, coordinator, compensating transaction participant. |
| `configuration/` | Validate trees, create versioned snapshots, diff trees, check compatibility, serialize updates, and run participant prepare/commit/rollback/finalize. | Single-purpose validator/differ/manager and transaction coordinator. Rollback is compensating behavior, not database ACID. |
| `state/` | Capture navigation-state snapshots and decide whether route, params, tab, and history state can be preserved. Defines framework-independent reconciliation contracts. | Memento and preservation planning. Framework-specific state work is delegated to adapters. |
| `runtime/` | Publish immutable configuration/tree snapshots and correlate transactions with React render acknowledgements. | Observable external store and acknowledgement handshake. |
| `policies/` | Resolve per-route policy configuration and orchestrate policy evaluation. | Strategy orchestration. |
| `rules/` | Independent route-enabled, authentication, role, and permission checks implementing `NavigationRule`. The default policy runs them in order and stops at the first denial. | Strategy / ordered rule chain; adding a rule does not require expanding the engine. |
| `guards/` | Asynchronous route `canActivate` contract, run by the engine after policy approval and before navigation. | Guard / authorization hook. |
| `security/` | Security-context provider contract. The HRMS app implementation is injected from `hrms_app/navigation/security`, keeping platform navigation independent of app authentication storage. Its current scaffold fails closed (unauthenticated, no roles/permissions) until the app auth flow supplies real values. | Dependency inversion through a provider abstraction. |
| `linking/` | Build prefixes and nested screen paths for React Navigation; also contains optional URL parser and handler contracts. Active providers pass the generated linking options to the container. | Configuration builder and parser/handler. Avoid mounting custom URL handling for the same URLs unless duplicate handling is intended. |
| `transitions/` | Resolve route/tree transition profiles, coordinate exit/action/enter, and drive native or web animations. | Strategy, registry, resolver, controller factory, and platform adapters. |
| `transitions/tree/` | Store and resolve transition profiles by navigation path. | Registry and resolver. |
| `transitions/controllers/` | Shared transition controller and animation-driver contracts/factory. | Factory and interface segregation. |
| `transitions/adapters/` | Platform-specific native Reanimated and web animation drivers. | Adapter/strategy. |
| `transitions/hooks/` | Connect screen lifecycle to transition behavior. | React hook adapter over transition services. |
| `hooks/` | Screen-facing hooks for current route, deep links, builder utilities, tab scrolling, and navigation-tree updates. | React consumer adapters; they should not own registries or policy decisions. |
| `di/` | Construct the service graph and map dependency keys to implementations. The app supplies root navigator identity and security context at composition time. | Composition root / dependency injection. |

### SOLID boundaries

- **Single Responsibility:** validation, diffing, policy evaluation, state inspection, rendering, and React Navigation commands have separate owners.
- **Open/Closed:** add policy rules and transaction participants without embedding each behavior in `DefaultNavigationEngine`.
- **Liskov Substitution:** `DynamicNavigationEngine` extends the default engine while retaining its navigation operations; tree updating is an additional dynamic capability.
- **Interface Segregation:** commands, state inspection, runtime control, linking, and security are separate contracts.
- **Dependency Inversion:** the engine depends on navigation abstractions; React Navigation and app security are supplied at composition time.

The validator requires globally unambiguous route names because the current route and screen registries resolve by name rather than full path. It also enforces the stack-root requirement used by `RootBuilder`.

## Dynamic tree update flow

```mermaid
sequenceDiagram
  participant Caller as useUpdateNavigationTree
  participant Engine as DynamicNavigationEngine
  participant Tx as NavigationUpdateTransaction
  participant Config as NavigationConfigurationManager
  participant Registry as Registry participant
  participant State as State/runtime participant
  participant Store as NavigationRuntimeStore
  participant Provider as NavigationProvider
  participant Ack as NavigationRuntimeAcknowledgement

  Caller->>Engine: updateTree(newTree)
  Engine->>Tx: execute(newTree)
  Tx->>Config: validate, version, diff
  Tx->>Registry: prepare replacement
  Tx->>State: capture, check compatibility, reconcile
  Tx->>Registry: commit route and navigator indexes
  Tx->>State: publish new tree and wait for render
  State->>Store: publish(tree, version, transaction)
  Store-->>Provider: notify subscriber
  Provider->>Provider: render new route tree
  Provider->>Ack: acknowledge committed render
  State->>State: apply reconciled root state with resetRoot
  Tx->>Config: commit configuration snapshot
  Tx->>Registry: finalize (no-op)
  Tx->>State: finalize staged runtime resources
  Tx-->>Engine: committed result
```

`NavigationUpdateTransaction` uses a shared lock and can execute multiple updates sequentially. On a pre-configuration-commit failure, it rolls prepared participants back in reverse order. Registry replacement and runtime state restoration use the same previous/next snapshots, so route lookup and rendered configuration return together.

## Deep linking and persistence

`buildLinkingConfig(tree)` creates the prefixes and nested screen mapping consumed by the active provider. React Navigation currently handles URL-to-state linking directly; deep-link entry does not use the engine policy/guard/transition pipeline. The standalone `NavigationContainer.tsx` also supports linking but is not the app's active container path.

`NavigationProvider` waits for `NavigationStatePersistence.restore()` before mounting the container, then passes the restored snapshot as `initialState`. The provider checks saved route names and nested navigator state against the current tree; stale checkpoints are cleared and fall back to the configured initial route. State changes update a `globalThis` checkpoint immediately for Fast Refresh and are serialized to AsyncStorage through `AsyncStorageNavigationStateAdapter` for restoration after app restarts. Missing, malformed, or unsupported saved state also falls back to the configured initial route. `clear()` removes both checkpoints.

## Key entry points

- `di/registerNavigationDependencies.ts` — constructs and wires platform services and update participants.
- `providers/NavigationProvider.tsx` — provider, runtime subscription, container, linking, and render acknowledgement.
- `services/DefaultNavigationEngine.ts` — navigation orchestration and policy/guard/transition pipeline.
- `services/DynamicNavigationEngine.ts` — versioned tree update API.
- `services/NavigationStatePersistence.ts` and `adapters/AsyncStorageNavigationStateAdapter.ts` — Fast Refresh and durable navigation-state restoration.
- `adapters/ReactNavigationAdapter.ts` — navigation command adapter.
- `registry/NavigationTargetResolver.ts` — resolves route names to their nested navigator chain.
- `builders/ModalOptionsMapper.tsx` — maps shared options to native-stack modal options and merges nested route overrides.
- `adapters/extensions/ReactNavigationRuntimePortImpl.ts` — runtime tree/state apply and rollback.
- `builders/ScreenBuilder.tsx`, `builders/TransitionScreenComponent.tsx`, and `transitions/hooks/useScreenTransition.ts` — shared screen mapping and transition-aware wrapper.
- `builders/tab/TabBarRenderer.tsx` and `builders/tab/TabBuilderLogic.ts` — tab-bar display, route visibility, and existing nested-tab selection behavior.
- `configuration/NavigationUpdateTransaction.ts` — serialized configuration update lifecycle.
- `registry/NavigationTreeRegistryUpdateParticipant.ts` — transactional registry synchronization.
- `hooks/useUpdateNavigationTree.ts` — screen-facing tree update operation.
