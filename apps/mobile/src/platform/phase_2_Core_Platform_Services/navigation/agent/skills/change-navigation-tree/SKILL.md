---
name: change-navigation-tree
description: Plan and implement route-tree changes while preserving validation, unique route names, registry synchronization, and state reconciliation.
---

# Change the navigation tree

1. Find the app-owned tree and the builder that renders the target node type.
2. Verify the root is a stack and route names are unique across the tree.
3. Check linking paths, policies, guards, transition profiles, and nested screen params affected by the route.
4. For startup configuration, ensure validation occurs before registry/adapter side effects.
5. For runtime changes, route through `DynamicNavigationEngine.updateTree()` and inspect every registered update participant, acknowledgement, rollback, and fallback behavior.
6. Update architecture docs and focused tests for changed invariants.

Do not mutate a live tree, registry, or runtime store directly.
