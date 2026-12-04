ModalEngine Developer Skills
This file provides the required workflow for developers and AI assistants working on the Core Platform ModalEngine module.
Skill 1: Understand a ModalEngine change
When a requirement is received:
1. Restate the required behavior in concrete terms.
2. Identify the caller and expected outcome.
3. Determine whether the requirement is generic platform behavior or application-specific behavior.
4. Identify the relevant contracts, models, implementation, registries, providers, configuration, and DI registration.
5. Inspect callers and tests before proposing a change.
Do not begin implementation based only on a file name or a partial snippet.
Skill 2: Analyze submitted code
When code is submitted for review, analysis only is the default. Do not rewrite, refactor, create, delete, or modify code unless the user explicitly approves implementation.

For each submitted file, explain:
- File and symbol responsibilities.
- Inputs and outputs.
- Incoming and outgoing dependencies.
- Runtime execution flow.
- Registration and initialization behavior.
- Lifecycle and disposal behavior.
- Error and cleanup behavior.
- Type-safety and performance considerations.
- Core versus application ownership.
Classify findings as:
- Architectural issue
- Logical/functional issue
- Dependency issue
- Lifecycle/cleanup issue
- Type-safety issue
- Performance issue
- Validation/error-handling issue
- Documentation or test gap
Separate confirmed issues from risks that require additional files or runtime evidence.
Skill 3: Trace the modal request lifecycle
For a request, trace the complete path:
1. Application caller.
2. IModalEngine API.
3. Request validation.
4. Duplicate-ID handling.
5. Pending-result registration.
6. Stack insertion.
7. Lifecycle opening transition.
8. Renderer/provider/host presentation.
9. Host snapshot publication.
10. React component resolution and rendering.
11. User action or programmatic completion.
12. Closing transition and host dismissal.
13. Stack removal and result settlement.
14. Event publication and cleanup.
When investigating a failure, identify the last confirmed successful stage. Do not assume the next stage completed.
Skill 4: Trace dependency registration
Inspect the dependency graph created by registerModalDependencies:
- Dependency keys.
- Concrete implementations.
- Construction order.
- Required constructor dependencies.
- Registration order.
- Host callback wiring.
- Engine registration with the platform.
- Initialization and disposal ordering.
Check for duplicate keys, partially completed registration, circular dependencies, and services that are registered but never consumed.
Skill 5: Work with the two registries
Treat the registries as separate responsibilities:
- ModalRegistry resolves metadata/definitions and optional prop validation.
- ModalComponentRegistry resolves React components for rendering.
When adding a registered modal, verify that both registrations use the same component key and that props satisfy the metadata contract.

Do not merge the registries unless an explicit architecture decision authorizes it.
Skill 6: Work with configuration
When adding or changing a configuration value, trace all of these locations:
1. Configuration interface/type.
2. Default configuration.
3. Validator.
4. Snapshot creation/update/reset.
5. Dependency registration.
6. Runtime consumer.
7. Tests and documentation.
A configuration property is not operational merely because it exists in a type or defaults object.
Skill 7: Investigate presentation issues
For a modal that does not appear or renders incorrectly, inspect:
- Request content discriminator.
- Metadata registry entry.
- Component registry entry.
- Component key consistency.
- Host snapshot contents.
- Host subscription behavior.
- ModalHost component resolution.
- Presentation style and animation handling.
- Provider/host dismissal callback wiring.
Check whether the request uses registered or custom content. Do not assume both paths are implemented.
Skill 8: Investigate result and dismissal issues
For unresolved promises or incorrect results, inspect:
- Result handler registration.
- Duplicate pending result IDs.
- Engine completion guards.
- Presentation task completion.
- Lifecycle transition success/failure.
- Provider and host dismissal.
- Stack removal.
- Result resolution/rejection.
- closeAll and dispose failure handling.
Check that every accepted request has a defined settlement path.
Skill 9: Implement after approval
Only after explicit approval:
1. Confirm the scope.
2. List the exact files to change.
3. Preserve working behavior and public contracts unless change is required and approved.
4. Make changes incrementally, file by file.
5. Do not introduce new architecture when an existing abstraction is sufficient.
6. Keep Core independent of consuming applications.
7. Update tests and documentation where appropriate.
8. Run available validation commands.
If a required file or interface has not been supplied, request it rather than inventing its contents.
Skill 10: Validate and report
Run the repository's actual validation commands, as available, for example:
npx tsc --noEmit
Also run relevant tests and lint/build checks if configured.

Report:
- Files changed.
- Behavior changed.
- Architectural ownership.
- Tests/checks executed.
- Actual command results.
- Remaining limitations or unverified behavior.
Never state that a check passed unless it was executed successfully.
Current review cautions
The submitted implementation review identified areas that need verification before being described as fully supported:
- Configuration manager runtime consumption.
- Enforcement of stack depth/nesting/replacement/priority options.
- Consistency between metadata and component registries.
- The duplicate implementation content in IModalComponentRegistry.ts.
- End-to-end custom-content rendering.
- Application of all animation and drag-to-close options.
- Modal-ID-specific event subscription cleanup.
- Request immutability in stack snapshots.
- Type safety in result handling and platform typing.
These cautions are based on the code supplied for review. Reinspect the repository before changing or removing any item.