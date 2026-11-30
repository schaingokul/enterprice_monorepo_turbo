# Navigation agent framework

This directory contains task guidance for agents that inspect or change the reusable navigation engine. It complements the module architecture in `../README.md` and the binding constraints in `../AGENTS.md`.

## Source of truth

1. `../AGENTS.md` defines non-negotiable ownership, dependency, security, and transaction rules.
2. `../README.md` describes the current code and runtime architecture. Verify code when documentation and implementation differ.
3. `rules/NavigationAgentRules.md` defines how an agent should investigate, propose, and validate work.
4. `skills/*/SKILL.md` provide task playbooks. Load the relevant playbook only for the task at hand.
5. `mcp/README.md` specifies a future MCP interface. It is a design document, not an implemented or connected MCP server.

## Current runtime flow

`PlatformBootstrap` configures navigation through `hrms_app/navigation/appConfigureNavigation.ts` and `di/registerNavigationDependencies.ts`. The composition root creates registries, adapters, policies, transition services, persistence, runtime state, and update participants, then registers `DynamicNavigationEngine` in the platform dependency container. `AppProviders` resolves these services and supplies the app tree to the active `providers/NavigationProvider.tsx`.

The provider restores compatible persisted state before mounting the sole `NavigationContainer`. `NavigationRenderer` passes the active tree to `RootBuilder` and the navigator builders. Screens request navigation through the engine. The engine resolves routes, evaluates policy rules and guards, invokes transitions, then calls the React Navigation adapter. State changes are persisted through `NavigationStatePersistence`.

Tree updates take a separate path: `DynamicNavigationEngine.updateTree()` → `NavigationUpdateTransaction` → configuration validation/diff → registry and state participants → runtime snapshot publication → provider render acknowledgement → commit/finalize. Failures before configuration commit trigger reverse participant rollback.

## Ownership map

| Path | Responsibility | Agent boundary |
|---|---|---|
| `models/`, `types/` | Tree/domain objects and public type contracts | Keep framework state out of domain models; preserve route-name assumptions. |
| `engine/` | Engine-facing contract | Change API deliberately; inspect all implementations and consumers. |
| `services/` | Navigation orchestration, history, persistence, dynamic engine | Keep storage/framework work behind adapters; avoid adding unrelated responsibilities to the default engine. |
| `di/` | Composition root and dependency registration | Wire implementations and contracts consistently; do not put feature UI here. |
| `providers/` | React context, container lifecycle, state restore, runtime subscription | Confirm the active provider in `AppProviders`; do not create a second active container. |
| `builders/` | Render tree nodes as React Navigation navigators/screens; `ScreenBuilder` maps shared screen definitions. `builders/tab/` separates tab-bar rendering and route-selection logic. | Keep builders as render adapters; tab route presses request navigation through the engine. |
| `registry/` | Route, screen, navigator, and tree indexes; `NavigationTargetResolver` maps a route name to its nested route chain. | Keep registry changes transactional and reversible. |
| `adapters/` | Bridge engine contracts to React Navigation and tab operations | Keep framework calls at the adapter boundary. |
| `adapters/extensions/` | State capture/reconciliation, runtime ports, and update participant coordination | Preserve snapshot and rollback semantics; do not mutate private React Navigation state. |
| `configuration/` | Validation, snapshots, diffs, compatibility, locks, and transactions | Keep validation/planning deterministic and side effects in participants. |
| `state/` | Framework-independent state preservation and compatibility plans | Keep planners pure; delegate live state changes to adapters. |
| `runtime/` | Immutable published tree/version and render acknowledgements | Correlate acknowledgements with transaction and version. |
| `policies/`, `rules/` | Resolve and evaluate route policy | Add checks as rules; maintain ordered denial behavior. |
| `guards/` | Asynchronous route activation checks | Keep route activation separate from policy evaluation. |
| `security/` | Injected security context contracts | Fail closed; app identity and permissions remain app-owned. |
| `linking/` | Prefixes, nested paths, parser and handler contracts | Avoid duplicate URL handling in active provider and custom listeners. |
| `transitions/` | Transition resolution, coordination, and public transition contracts | Keep timing/platform details out of engine and domain models. |
| `transitions/tree/` | Transition profiles indexed/resolved by navigation path | Ensure profiles match active route paths. |
| `transitions/controllers/` | Controller and animation-driver contracts/factory | Preserve platform-neutral contracts. |
| `transitions/adapters/native/` | Reanimated/native driver and hook | Native implementation only. |
| `transitions/adapters/web/` | Web transition driver | Web implementation only; do not assume React Native globals. |
| `transitions/hooks/` | Screen lifecycle integration | Register/unregister controllers with component lifecycle. |
| `hooks/` | Screen-facing navigation conveniences | Delegate decisions and mutations to engine contracts. |
| `src/hrms_app/navigation/` | HRMS route tree, drawer UI, policies, roles, app security | Application-specific; do not move app assumptions into platform engine. |
| `src/platform/providers/AppProviders.tsx` | App/platform provider composition | Verify there is one active navigation provider/container. |
| `src/platform/shared/components/navigation/TabBar/` | Reusable tab-bar UI | Keep it independent of HRMS screen modules. |

## Provider note

`AppProviders.tsx` uses `NavigationProvider.tsx`. `DynamicNavigationProvider.tsx` is an alternate implementation and is not the active app path. `NavigationProvider.tsx` also contains a commented legacy implementation; treat only the exported implementation as executable code and avoid using the commented block as current behavior. A future cleanup should remove or archive that dead block as a separate reviewed change.

## Skills

- [Trace a navigation request](./skills/trace-navigation-request/SKILL.md)
- [Change the navigation tree](./skills/change-navigation-tree/SKILL.md)
- [Change policy or security](./skills/change-navigation-security/SKILL.md)
- [Change persistence or runtime updates](./skills/change-navigation-runtime/SKILL.md)
- [Change links or transitions](./skills/change-linking-transitions/SKILL.md)
- [Plan a dependency upgrade](./skills/upgrade-navigation-dependencies/SKILL.md)

## MCP boundary

The MCP server should help an agent inspect, trace, validate, and prepare reviewable patches. It must not replace `DynamicNavigationEngine`, mutate live app navigation state, bypass `AGENTS.md`, or apply broad code changes without a user-reviewed change plan. See [mcp/README.md](./mcp/README.md).

## Recovery copies

Before adding this framework, copies were saved in `backups/README.md.20261128.bak` and `backups/AGENTS.md.20261128.bak`. Keep these files as recovery snapshots; update the canonical documents rather than overwriting the backups.
