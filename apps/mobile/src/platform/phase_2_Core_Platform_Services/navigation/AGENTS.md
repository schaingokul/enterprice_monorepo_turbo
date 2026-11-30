# Navigation architecture rules

These rules apply to this navigation module and its app-level composition in `hrms_app/bootstrap/configureNavigation.ts`.

For agent task procedures and the proposed MCP boundary, see [agent/README.md](./agent/README.md). These materials supplement this file; they do not override its architecture rules.

## Ownership and dependency direction

1. Keep each behavior in its owning folder: builders render, registries index, policies/rules decide, guards authorize route activation, adapters bridge frameworks, and services orchestrate.
2. Keep platform navigation independent of HRMS screens, app authentication stores, and other app-specific modules. Supply app implementations through constructor dependencies or provider props from the app composition root.
3. Make `NavigationEngine`, `NavigationAdapter`, `NavigationSecurityContextProvider`, runtime ports, and update participant interfaces the boundaries between layers. Do not reach into React Navigation from engine, policy, registry, or configuration code.
4. Do not add new responsibilities to `DefaultNavigationEngine` when they belong in a rule, guard, adapter, resolver, participant, or focused service.
5. Keep one active `NavigationContainer` owner in the app. The app uses `providers/NavigationProvider.tsx`; alternate providers and wrappers must not independently own the same global `navigationRef` in the active tree.

## SOLID and pattern rules

1. Give a class one reason to change. Keep validation, diffing, state inspection, compatibility checks, rendering, security decisions, and framework operations separate.
2. Add policy behavior as a `NavigationRule` and compose it through `DefaultNavigationPolicy`. Keep route activation behavior in `NavigationGuard` implementations.
3. Add side effects to dynamic tree updates as `NavigationUpdateParticipant`s. A participant must stage in `prepare`, make reversible changes in `commit`, restore in `rollback`, and reserve `finalize` for cleanup after the configuration commits.
4. Keep engine and platform code dependent on contracts. Implement framework or app details behind adapters/providers and inject them at composition time.
5. Keep framework-specific state shapes and calls inside navigation adapters. State/configuration planners must remain pure and must not mutate live state.

## Navigation tree and registry rules

1. Treat a `NavigationTree` and its nested nodes as immutable configuration. Create a new tree/node when changing configuration so snapshots and diffs remain meaningful.
2. Keep the root navigator a `stack`; `RootBuilder` and `NavigationTreeValidator` depend on this invariant.
3. Keep screen and nested navigator route names unambiguous across a tree. Registries and engine APIs resolve by name, not by full path.
4. Validate a tree before mutating registries or mounting it. Keep validator rules aligned with builder and registry assumptions.
5. Update registries through the transaction participant when changing the active tree. Remove stale entries and preserve rollback behavior.
6. Compose HRMS drawer menus and their visual content in `hrms_app/navigation/` as nested `drawer` navigators beneath the root stack. Supply custom content through the navigator's `drawerContent` contract; keep `DrawerBuilder` as the React Navigation adapter and do not add another `NavigationContainer` or reach into React Navigation from ordinary app screens to open the drawer.

## Dynamic update rules

1. Route all runtime tree changes through `DynamicNavigationEngine.updateTree()`. Do not mutate the runtime store, registries, or provider tree directly.
2. Keep the configuration manager, transaction, registry participant, state participant, runtime store, and acknowledgement service in the same dependency graph.
3. Preserve update ordering: validate and diff; prepare every participant; commit reversible participants; render and acknowledge the matching runtime version; commit the configuration snapshot; then finalize.
4. Serialize updates with the shared update lock. A failed update must leave configuration, route indexes, and rendered runtime on the previous version; surface rollback failures.
5. Reconcile state using public React Navigation APIs. Do not write private navigation state or claim state preservation unless the reconciled state is actually applied.
6. Keep update results explicit: report the committed configuration version or the failure/rollback outcome.
7. Restore persisted navigation state before mounting the active container. Keep storage behind `NavigationStatePersistenceAdapter`, retain a `globalThis` checkpoint for Fast Refresh, serialize writes, and fall back to the configured initial route when saved state is unavailable or invalid.

## Security, linking, and transitions

1. Obtain authentication, roles, and permissions from the injected security-context provider. Do not hardcode an authenticated identity or grant permissions in platform navigation.
2. Fail closed when required security context is unavailable. The current HRMS provider is only a scaffold and must be connected to the real authentication source before protected routes are relied on.
3. Build linking configuration from the active tree and pass it to the active provider's React Navigation container. Do not process the same URL through both React Navigation linking and a custom listener unless duplicate handling is intentional.
4. Register transition controllers for opted-in mounted screens and unregister them on unmount. If a transition is enabled, its controller must be available to `TransitionManager` or the behavior must safely fall back without failing navigation.
5. Keep native and web animation details in their platform adapters; do not put animation-driver details in the engine or tree model.

## Change review checklist

- Does every changed file still have one clear folder responsibility?
- Are dependencies flowing through an interface or injected implementation?
- Are new routes valid, uniquely named, and reachable through the active builder path?
- If configuration changes, do registries, rendered tree, and navigation state move together and roll back together?
- If a policy or transition is enabled, is its provider/rule/controller actually registered in the active app composition?
- Are README architecture notes updated when ownership or communication flow changes?
- Add or update focused tests when changing validators, policy rules, tree diffs, state reconciliation, transaction behavior, or adapters.
