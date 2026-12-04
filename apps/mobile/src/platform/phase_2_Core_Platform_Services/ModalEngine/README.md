ModalEngine
1. Overview
ModalEngine is the Core Platform service responsible for managing modal requests, modal lifecycle, stack state, presentation, and completion results.

The Core implementation is intended to be reusable by applications. Application-specific modal definitions, React components, labels, and business workflows belong in the consuming application (for example, hrms_app), not in Core.

The current implementation uses a React Native presentation host and provider, while keeping modal contracts and engine orchestration in the Core ModalEngine module.
2. Architectural ownership
Core Platform owns
- Modal contracts and models.
- Modal request validation and lifecycle orchestration.
- Modal stack management.
- Modal metadata and component registries.
- Modal result handling.
- Platform-level presentation abstractions.
- React Native host/provider integration.
- Dependency registration for the Core modal service.
Consuming application owns
- Application-specific modal definitions and keys.
- Application-specific React components.
- Mapping business outcomes to modal requests.
- Application configuration choices.
- Registration of application modal metadata and components.
- Application services that call the Core modal engine.
Dependency direction: the application may depend on and configure Core. Core must not import or depend on an application such as HRMS.
3. Folder responsibilities
The following folders are part of the current ModalEngine structure:
Folder	Responsibility
adapters/	Adapts Core event infrastructure to the modal event-emitter contract.
configuration/	Modal configuration types, defaults, validation, and configuration snapshots.
contracts/	Interfaces defining the engine, host, provider, stack, registry, event, and result-handler boundaries.
core/	Main modal engine, lifecycle orchestration, stack manager, renderer, and result handling.
di/	Dependency keys and registration of ModalEngine dependencies.
errors/	Modal-specific error types and error definitions.
models/	Modal requests, options, state, presentation, stack, and definition models.
providers/	Presentation provider and React Native host/provider integration.
registry/	Modal metadata and React component registries.
types/	Shared modal-specific type definitions.


Confirm the actual file list in the repository before adding or moving files. This document describes folder responsibilities, not a requirement to create additional files.
4. Main components
ModalEngine
Coordinates modal operations:
- Initializes the engine.
- Validates and accepts modal requests.
- Tracks pending results and presentation tasks.
- Adds modal entries to the stack.
- Coordinates opening, closing, and dismissal.
- Resolves or rejects the result associated with a modal.
- Closes all active modals and disposes engine resources.
ModalManager
Owns the in-memory modal stack. It supports pushing, retrieving, updating, removing, and clearing entries. The active modal is currently determined by insertion order (the last entry in the map).
ModalLifecycle
Coordinates lifecycle transitions and corresponding stack updates/events. The observed states are:

idle → opening → open → closing → closed
ModalRenderer
Coordinates presentation through the provider and tracks rendering status.
Registries
Two registries have different responsibilities:
- ModalRegistry: stores modal metadata/definitions, including optional prop validation.
- ModalComponentRegistry: stores React components used by the presentation host.
A registered modal generally needs matching metadata and component registrations under the same component key.
React Native host and provider
- ReactNativeModalProvider adapts the provider abstraction to the host.
- ReactNativeModalHost maintains host entries and publishes snapshots to subscribers.
- ModalHost subscribes to host state and renders registered modal components using React Native modal presentation.
Result and event infrastructure
- ModalResultHandler stores pending modal result promises and settles them.
- ModalEventEmitterAdapter adapts the platform EventBus to the modal event-emitter contract.
5. Request and presentation flow
The current high-level flow is:
1. The consuming application calls the Core IModalEngine with a modal request.
2. ModalEngine validates the request and checks for duplicate IDs.
3. The result handler registers the pending result.
4. The modal manager adds the entry to the stack.
5. The lifecycle begins the opening transition.
6. The renderer asks the provider to present the request.
7. The provider delegates to the React Native host.
8. The host publishes a new snapshot.
9. ModalHost receives the snapshot and resolves the registered component.
10. When the modal completes or is dismissed, the engine coordinates closing and host dismissal.
11. The result handler resolves or rejects the pending result.
Exact ordering and error behavior are defined by the implementation. Re-check the source when changing this flow.
6. Registration and initialization
registerModalDependencies currently constructs and registers the ModalEngine dependency graph, including configuration management, event adaptation, manager, result handler, registries, host, provider, renderer, lifecycle, and engine.

Platform.ts registers the EventEngine and ModalEngine as platform engines. The platform initializes registered engines and disposes them in reverse registration order.

The host dismissal callback is connected to the engine's dismiss operation during dependency registration.

The configuration manager is currently registered in the dependency container, but the reviewed ModalEngineDependencies did not show it being injected into the engine. Confirm configuration consumption before relying on runtime configuration values.
7. Application integration boundary
An application may:
1. Define application-specific modal keys and definitions.
2. Create application-specific React components.
3. Register metadata in ModalRegistry.
4. Register components in ModalComponentRegistry.
5. Build an application service that translates business actions into Core modal requests.
6. Configure application defaults without adding application-specific logic to Platform.ts or other Core files.
Do not put HRMS-specific modal definitions, components, or business rules into Core.
8. Current implementation notes and known limitations
The following items were identified during review of the submitted implementation. They are documented as current review findings, not as intended behavior:
- ModalConfigurationManager is registered, but its settings were not shown as being consumed by ModalEngine. Verify integration before assuming stack limits or defaults are enforced.
- ModalManager snapshots the entry and state, but retains the original request reference. Mutating the request after insertion may therefore affect data observed through the entry.
- Stack configuration such as maximum depth, nested-modal policy, and replacement policy was not shown as enforced in the reviewed manager/engine flow.
- Modal priority is present in options but was not shown as affecting active-modal selection.
- The metadata registry and component registry can become inconsistent if only one registration succeeds.
- The submitted IModalComponentRegistry.ts content duplicated a concrete registry implementation rather than defining an interface. Verify and correct the file's intended role before relying on its name.
- The request model supports custom content, but the reviewed ModalHost path returned no rendered content for custom content. Custom rendering is therefore not established as supported end-to-end.
- Presentation options include animation type/duration and drag-to-close settings, while the reviewed host path did not apply all of those options.
- ModalEventEmitterAdapter.removeListeners(modalId) was unimplemented, and subscriptions were not associated with modal IDs.
- ModalStack's initial constant was not frozen in the submitted implementation.
- Result-handler internals use any, which weakens result type safety.
- The host's optional dismissal result was not used by the React Native host implementation; result settlement is handled by the engine/result handler path.
- Platform.ts contains a broad string index signature typed as any; this reduces type safety.
Revalidate each item against the current repository before making changes. Some may have changed since the reviewed code was submitted.
9. Extension checklist
Before extending ModalEngine:
- Identify whether the requirement belongs to Core or the consuming application.
- Read the relevant contracts, models, implementation, and dependency registration.
- Check whether an existing abstraction already supports the requirement.
- Preserve the Core-to-application dependency direction.
- Update contracts and implementations consistently.
- Check both metadata and component registration paths.
- Verify lifecycle cleanup and pending-result settlement on success and failure.
- Verify configuration is actually consumed before documenting it as operational.
- Add or update tests for normal, failure, and disposal paths.
- Run the repository's TypeScript and test commands and report their actual results.
10. Scope
This README documents the implementation that was supplied for review. It does not claim that unsubmitted files, tests, or runtime behavior have been verified.