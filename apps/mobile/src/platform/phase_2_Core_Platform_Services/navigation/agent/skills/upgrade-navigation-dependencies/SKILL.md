---
name: upgrade-navigation-dependencies
description: Prepare a compatibility and migration plan for React Navigation, React Native, animation, persistence, or navigation SDK dependency upgrades.
---

# Plan a navigation dependency upgrade

1. Record installed and proposed versions from package manifests and lockfiles.
2. Identify official migration notes, peer constraints, platform/native requirements, and breaking API changes for the exact versions.
3. Map each change to local builders, adapters, providers, linking, transitions, and native setup.
4. Propose a staged migration with rollback points and validation commands before package changes.
5. Do not silently update dependencies or lockfiles. Apply an upgrade only after the user approves the concrete plan.

Do not report compatibility based only on semver ranges; inspect the resolved lockfile versions and actual APIs used.
