# Navigation agent rules

These rules guide AI-assisted work. The canonical module constraints remain in `../../AGENTS.md`.

## Investigation

1. Read `../../README.md` and `../../AGENTS.md` before proposing changes.
2. Trace the active app composition from `src/platform/providers/AppProviders.tsx` through `appConfigureNavigation.ts`, dependency registration, the provider, renderer, builders, and the relevant consumer.
3. Confirm which implementation is active. In particular, `NavigationProvider` is active in `AppProviders`; `DynamicNavigationProvider` is an alternate path.
4. Read the smallest complete call chain and its tests. Report concrete file paths and distinguish confirmed behavior from inference.
5. Check for app-specific dependencies crossing into platform code and for framework details crossing into engine/domain layers.

## Change planning

1. State the behavior and ownership layer before editing.
2. List the affected contracts, composition registrations, consumers, docs, and focused validation commands.
3. Prefer a focused rule, guard, adapter, builder, transaction participant, or service over expanding a class with unrelated duties.
4. Preserve the root-stack requirement, globally unambiguous route names, single active container, fail-closed security, immutable trees, and transactional rollback.
5. For upgrades, identify current and target package versions, breaking API changes, affected adapters, native platform requirements, and migration steps before editing package files.

## Apply and validate

1. Keep patches limited to the agreed navigation scope and preserve unrelated working-tree changes.
2. Do not directly mutate registries, the runtime store, or provider tree for a runtime tree change; use `DynamicNavigationEngine.updateTree()` and participants.
3. Run only the focused checks appropriate to the change, and only when requested or authorized. Never claim a test passed unless it was run and its result inspected.
4. Summarize changed files, behavior, validation performed, and known gaps. Do not claim device behavior from unit tests.

## MCP safety

MCP tools are advisory/repository tools. They must not expose credentials, invent permissions, run arbitrary shell commands, silently edit files, or bypass user review. A patch tool should return a bounded diff and validation plan; application of that patch requires an explicit approval step in the host integration.
