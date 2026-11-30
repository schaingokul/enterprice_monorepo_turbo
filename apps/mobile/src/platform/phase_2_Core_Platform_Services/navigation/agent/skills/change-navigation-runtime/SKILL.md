---
name: change-navigation-runtime
description: Analyze or change navigation state restoration, persistence, Fast Refresh behavior, dynamic tree transactions, and rollback.
---

# Change persistence or runtime updates

1. Separate restart restoration (`NavigationStatePersistence` and storage adapter) from in-process runtime tree updates.
2. Trace provider restore-before-container behavior and compatibility checks against the active tree.
3. For tree updates, follow transaction prepare → participant prepare → reversible commit → render acknowledgement → configuration commit → finalize.
4. Check reverse-order rollback, acknowledgement timeout/failure, stale state fallback, and serialized writes as applicable.
5. Keep React Navigation state shapes and API calls inside adapters; state planners should remain pure.
6. Update focused state/transaction tests and docs when behavior or failure semantics change.
