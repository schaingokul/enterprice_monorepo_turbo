ModalEngine Rules
These rules govern changes within the Core Platform ModalEngine module.
1. Architecture boundaries
1. ModalEngine is a reusable Core Platform capability.
2. Core may define generic modal contracts, lifecycle behavior, registries, adapters, and presentation infrastructure.
3. Application-specific definitions, components, business workflows, and application defaults belong in the consuming application.
4. Core must never import from or depend on hrms_app or another consuming application.
5. Application code may depend on and configure Core.
6. Do not add application-specific flags, modal keys, UI components, or business rules to Platform.ts.
7. Do not create a second bootstrap, provider, registry, or service when an existing one already fulfils the responsibility.
2. Ownership rules
- models/: shared modal data structures and value types.
- contracts/: abstractions and public boundaries.
- core/: orchestration and lifecycle behavior.
- configuration/: generic Core modal configuration, defaults, validation, and snapshots.
- registry/: generic metadata and component lookup registries.
- providers/: host/provider presentation boundary and platform-specific presentation implementation.
- adapters/: integration between modal contracts and other Core infrastructure.
- di/: dependency keys and composition/registration.
- errors/: modal-specific errors.
- types/: shared modal-specific type definitions.
Do not move a responsibility across folders merely to satisfy an application-specific requirement. Confirm the existing module conventions first.
3. Dependency rules
1. Contracts should not depend on application components.
2. Core models should not import application types.
3. The engine should depend on abstractions where the existing design provides them.
4. React Native-specific rendering belongs behind the provider/host boundary, not in application business services.
5. Event infrastructure integration should be isolated through the adapter.
6. Avoid circular dependencies between engine, registry, provider, and lifecycle modules.
7. Do not introduce a new dependency container or duplicate dependency keys.
4. Registration rules
1. Register each dependency through the established ModalEngine registration function.
2. Use the existing dependency keys; do not create aliases for the same service without a demonstrated need.
3. Register metadata and component implementations consistently.
4. Ensure duplicate registration behavior is explicit and predictable.
5. If registration can fail partway through, consider how partially registered dependencies are rolled back.
6. Do not claim that a modal is usable merely because it exists in one registry; verify the metadata and component lookup paths.
5. Lifecycle and result rules
1. Preserve the defined lifecycle sequence: idle → opening → open → closing → closed.
2. Keep stack state, host presentation state, renderer state, and pending-result state synchronized.
3. Every accepted request must have a clear completion path.
4. Success, cancellation, dismissal, presentation failure, and disposal must settle pending results according to the public contract.
5. Prevent duplicate completion of the same modal.
6. Do not remove a modal from the stack before the implementation's required dismissal/cleanup steps have completed.
7. Cleanup errors must not silently leave unresolved promises or inaccessible host entries.
8. closeAll and dispose must account for failures while closing individual modals.
6. Stack rules
1. Modal IDs must be unique while active.
2. Stack ordering and active-modal selection must be deterministic.
3. If maximum depth, nesting, replacement, or priority options are exposed, their enforcement and precedence must be explicit.
4. Do not document a stack option as supported until the engine/manager actually applies it.
5. Snapshots should not expose mutable internal state unintentionally.
6. Decide and document whether request objects are copied, frozen, or treated as immutable.
7. Configuration rules
1. Validate configuration at the boundary where it enters the system.
2. Keep configuration versioning explicit.
3. Configuration snapshots should be immutable to the degree required by the data model.
4. Defaults must have one clear source of truth.
5. A configuration manager being registered does not prove that the engine consumes its values.
6. When adding a configuration option, update its type, default, validator, snapshot behavior, and runtime consumer together.
8. Registry rules
1. Keep metadata registration separate from React component registration; they serve different purposes.
2. Use the same component key across the metadata and component registration paths.
3. Define clear behavior for duplicate keys, missing keys, and unregister operations.
4. Keep heterogeneous React component props typed at the narrowest practical boundary.
5. A file named IModalComponentRegistry.ts should contain the interface/contract, not a duplicate concrete implementation.
6. Avoid partial registry state when a registration operation fails.
9. Host and presentation rules
1. The host should render only content it can resolve through the supported content mechanism.
2. Do not advertise custom content as supported unless a renderer path is implemented end-to-end.
3. Apply presentation options consistently or explicitly mark unsupported options.
4. Keep host subscription snapshots stable and suitable for useSyncExternalStore.
5. Ensure subscriptions are released when their owner is disposed or unmounted.
6. Host dismissal callbacks must route back through the established engine lifecycle.
10. Event rules
1. Event emission must not unexpectedly interrupt critical lifecycle cleanup.
2. Event publication failures should be handled and observable.
3. Subscription ownership must be clear.
4. removeListeners(modalId) must either work as its contract promises or be removed/redefined consistently.
5. removeAllListeners and disposal must release every owned subscription.
6. Avoid swallowing event failures without logging or another observability mechanism.
11. Type-safety rules
1. Avoid any; use unknown, generics, or discriminated unions where practical.
2. Keep request content unions exhaustive.
3. Keep modal result types correlated with the operation/request where the public API permits it.
4. Avoid broad index signatures such as [key: string]: any.
5. Keep interfaces and implementations in their correctly named files.
6. Do not weaken public contracts to make one implementation compile.
12. Change workflow
Before modifying ModalEngine:
1. Read the relevant README, rules.md, and skills.md.
2. Inspect the existing file and its callers.
3. Identify whether the change is Core-owned or application-owned.
4. Explain the proposed design, affected files, dependency direction, and lifecycle impact.
5. Wait for explicit approval when following the project's review-first workflow.
6. Make the smallest coherent change.
7. Validate imports, TypeScript, lifecycle behavior, and tests.
8. Report exactly what changed and which checks were actually run.
13. Prohibited changes
- Core imports from hrms_app.
- HRMS-specific modal keys/components/business rules in Core.
- Duplicate bootstrap/provider/container/registry systems without a proven requirement.
- Unrelated rewrites during a focused modal change.
- Silent changes to public contracts or lifecycle semantics.
- Claiming unsupported features are implemented.
- Claiming tests or builds passed when they were not run.