# Navigation builders

Builders translate the framework-independent navigation tree into React Navigation components. They are rendering adapters: route authorization and navigation decisions belong to the engine, policies, and guards; app-specific route composition belongs to the app.

## Render flow

```mermaid
flowchart TD
  A[NavigationProvider] --> B[RootBuilder]
  B --> C[NavigatorBuilder]
  C --> D[StackBuilder]
  C --> E[TabBuilder]
  C --> F[DrawerBuilder]
  C --> G[ModalBuilder]
  D --> H[NestedNavigator / NavigationNodeRenderer]
  E --> I[TabBarRenderer]
  D --> J[ScreenBuilder]
  E --> J
  F --> J
  G --> J
  J --> K[TransitionScreenComponent]
```

`RootBuilder` enforces the required stack root. `NavigatorBuilder` dispatches by navigator type. Each concrete builder maps its children to the matching React Navigation navigator, while `NestedNavigator` and `NavigationNodeRenderer` handle recursive composition. `ScreenBuilder` normalizes a screen node and obtains its transition-aware component.

## File ownership

| File | Responsibility |
| --- | --- |
| `RootBuilder.tsx` | Validate the root exists and is a stack, then delegate rendering. |
| `NavigatorBuilder.tsx` | Exhaustively dispatch stack, tab, drawer, and modal nodes. |
| `StackBuilder.tsx` | Build native stack routes and map shared options; render nested navigator nodes. |
| `TabBuilder.tsx` | Build bottom-tab routes, hidden sub-tab routes, and connect tab presses to the navigation engine. |
| `DrawerBuilder.tsx` | Build drawer routes, optional app-provided drawer content, and shared drawer options. |
| `ModalBuilder.tsx` | Build native-stack modal routes and merge nested route options. |
| `ModalOptionsMapper.tsx` | Merge shared option objects and map them to native-stack options. |
| `NestedNavigator.tsx` | Check recursive navigator input and delegate by navigator type. |
| `NavigationNodeRenderer.tsx` | Render a screen or nested navigator node within a stack route. |
| `ScreenBuilder.tsx` | Convert a `ScreenNode` to the component, route name, and options expected by a navigator. |
| `TransitionScreenComponent.tsx` | Wrap opt-in screens with the transition hook and cache wrappers by node identity. |
| `tab/` | Tab bar rendering and focused tab behavior helpers. |
| `__tests__/` | Focused tests for builder option mapping. |

## Boundaries and dependencies

- Keep React Navigation imports and component construction in this rendering layer. Do not make engine, registry, policy, or tree-model code depend on navigator components.
- Builders should render the validated tree. They are not an authorization boundary; backend services must still authorize protected data and actions.
- The tab path currently imports the shared tab-bar components and visibility context from `src/platform/shared`. Treat these as explicit integration dependencies when considering extraction into an independently reusable package.
- Drawer UI is injected through the navigator's `drawerContent` contract. HRMS branding and menu composition belong in `src/hrms_app/navigation/`.
- Transition behavior is opt-in on a screen node. Keep animation mechanics in the transition adapter/hook layer.
- Preserve a single active `NavigationContainer` owner in the provider layer; builders must not mount a container.

## Change checklist

1. Read the navigation model and the owning builder before changing rendering behavior.
2. Keep option conversion local to the framework adapter and define merge precedence explicitly.
3. Preserve stable route names and React keys; check nested routes and hidden sub-tabs when changing tab registration.
4. Confirm the app's active provider still reaches `RootBuilder` and that app-specific UI remains injected.
5. Add or update focused tests for pure mapping/logic behavior when behavior changes. See `__tests__/README.md` and `tab/__tests__/README.md`.
6. Update this document when ownership, render flow, or integration dependencies change.

See the navigation-wide rules in [../AGENTS.md](../AGENTS.md) and the full runtime architecture in [../README.md](../README.md).
