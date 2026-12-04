# Builder change skills

Use these procedures when changing files in this directory. Follow the navigation-wide constraints in [../AGENTS.md](../AGENTS.md) as well.

## Add a navigator type

1. Confirm the domain model and validator support the new type before adding rendering code.
2. Add a focused builder that maps the model contract to React Navigation.
3. Add an exhaustive branch to `NavigatorBuilder`; keep the root stack invariant intact.
4. Export the builder from `index.ts` only if it is part of the intended public surface.
5. Check nested rendering, option mapping, and the active provider path. Add focused tests for pure mappings or decisions.

## Change screen or option mapping

1. Trace the shared `NavigationOptions` field to its model definition and every builder that consumes it.
2. Keep framework-specific types and conversions in builders. State the precedence when navigator, node, and screen options overlap.
3. Preserve defaults deliberately; do not assume an omitted option is equivalent across stack, tab, drawer, and modal navigators.
4. For nested modal routes, inspect both the containing navigator options and the child node/screen options.
5. Add regression coverage in the closest test directory and update the builders README if behavior or responsibility changed.

## Change screen transitions

1. Preserve the no-transition fast path: screens without `transition.enabled` should use their original component.
2. Keep the wrapper cache keyed by screen-node identity unless a reviewed change establishes a different lifecycle contract.
3. Keep transition lifecycle work in `useScreenTransition` and the transition system; the builder wrapper should remain a render adapter.
4. Verify screen props still reach the wrapped screen and that container layout remains compatible.

## Review before finishing

- Does this code only render the already-validated navigation configuration?
- Did the change add an app-specific dependency to a reusable builder?
- Are route names, keys, nested navigator rendering, and option precedence preserved?
- Is a new framework dependency isolated to the relevant builder?
- Are corresponding tests and documentation updated?
