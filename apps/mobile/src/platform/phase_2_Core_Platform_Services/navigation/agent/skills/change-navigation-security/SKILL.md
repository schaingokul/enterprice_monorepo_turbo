---
name: change-navigation-security
description: Trace and change route policies, rules, guards, roles, permissions, or the injected navigation security context.
---

# Change policy or security

1. Determine whether the behavior is a route policy rule or an asynchronous activation guard.
2. Trace `NavigationSecurityContextProvider` to its app implementation and dependency registration.
3. Confirm unavailable security data denies protected navigation; never add a default authenticated identity or implicit permission.
4. Add policy behavior through `NavigationRule` and policy composition, or route activation behavior through a guard contract.
5. Verify app roles and permissions remain in `hrms_app/navigation` and platform code remains app-agnostic.
