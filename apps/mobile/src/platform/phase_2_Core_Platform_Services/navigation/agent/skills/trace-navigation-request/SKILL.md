---
name: trace-navigation-request
description: Trace a route request from app composition through the navigation engine, policy, guard, transition, adapter, and rendered route.
---

# Trace a navigation request

1. Start at the caller (`useNavigationEngine`, app action, deep link, or drawer/tab action).
2. Resolve the active route tree and provider from `AppProviders` and app navigation composition.
3. Follow the engine route lookup, policy resolver/rules, guards, transition manager, adapter, and navigation ref.
4. Identify the result path: success, missing route, policy denial, guard denial, adapter failure, or transition fallback.
5. Report each hop as `file → function/contract → output/next dependency` and state which steps are verified in code.

Do not infer app route behavior from the platform module alone. Check the app tree and the actual screen or UI callback.
