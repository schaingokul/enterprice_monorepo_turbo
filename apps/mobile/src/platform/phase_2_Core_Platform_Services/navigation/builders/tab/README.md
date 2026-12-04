# Tab builder support

This folder contains the bottom-tab bar renderer and the pure helpers used by `../TabBuilder.tsx`.

## Responsibilities

- `TabBarRenderer.tsx` reads React Navigation's active tab state, resolves the focused nested route, combines configured and runtime visibility, adapts tab navigation props, filters available items, and renders either the standard or custom shared tab bar.
- `TabBuilderLogic.ts` owns pure decisions for root route names, submenu lookup, tab visibility, displayed item filtering, and custom tab press behavior.
- `TabBuilder.tsx` in the parent folder registers root and hidden sub-tab routes, keeps temporary submenu selection state, and delegates navigation requests through `useNavigationEngine`.

The shared tab UI comes from `src/platform/shared/components/navigation/TabBar/`; runtime visibility comes from the shared tab visibility context. These imports are integration seams and should be injected or abstracted if this engine is extracted into a standalone package.

## Behavior notes

- A tab navigator's visible items are filtered to configured root routes, the active submenu, and the special `back_to_main` entry.
- A parent screen's `subTabs` can resolve when either the parent route or a child route is focused.
- Pressing a parent with sub-tabs selects its first non-`back_to_main` child. Pressing a sub-tab navigates through the engine. The back item clears submenu state and returns to the first configured root child (falling back to `Home` if none exists).
- Visibility can be overridden at runtime by the visibility store; otherwise configured navigator and route options decide it.
- Do not bypass engine navigation for custom tab presses. The engine is where policy and route guards run.

Tests for the pure helpers live in [`__tests__/README.md`](./__tests__/README.md). See [`skills.md`](./skills.md) before changing tab behavior.
