---
name: change-linking-transitions
description: Trace or change nested deep-link configuration and route transition profiles across platform adapters.
---

# Change linking or transitions

1. Resolve the active tree and provider before changing URL or transition behavior.
2. For linking, follow prefixes and nested screen paths into the active `NavigationContainer`; check custom handlers for duplicate URL processing.
3. For transitions, follow route identity/profile resolution through the manager, mounted screen controller, driver contract, and platform adapter.
4. Confirm controller cleanup on unmount and a safe fallback when an optional transition driver is unavailable.
5. Keep native Reanimated and web animation details in their respective adapters.
