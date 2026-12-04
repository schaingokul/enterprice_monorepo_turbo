# Tab builder change skills

## Change tab selection or submenu behavior

1. Start with `TabBuilderLogic.ts`; keep route lookup, filtering, and press decisions pure where possible.
2. Trace the call site in `../TabBuilder.tsx` and rendering in `TabBarRenderer.tsx` before changing a helper's contract.
3. Keep all route changes flowing through the injected navigation engine so policies and guards remain in effect.
4. Preserve the `back_to_main` behavior deliberately, including the fallback when a tab has no configured root child.
5. Add or update a focused case in `__tests__/TabBuilderLogic.test.ts` for root names, route visibility, submenu resolution, item filtering, or press behavior.

## Change tab bar rendering or visibility

1. Distinguish configured visibility from runtime visibility; runtime state currently takes precedence where defined.
2. Confirm focused nested-route resolution still selects the intended visibility key.
3. Check both `standard` and `custom` presentations and the no-active-route/no-visible-bar paths.
4. Keep React Navigation prop adaptation in `TabBarRenderer` and presentation styling in shared tab UI components.
5. Do not move HRMS-specific labels, icons, or visual branding into this folder.

## Reuse and extraction review

- Identify the shared tab UI and visibility-context dependencies before claiming this folder is standalone.
- Prefer explicit contracts/injection for app-owned UI or state if extracting the engine as a package.
- Keep this folder's README aligned with runtime behavior and its tested assumptions.
