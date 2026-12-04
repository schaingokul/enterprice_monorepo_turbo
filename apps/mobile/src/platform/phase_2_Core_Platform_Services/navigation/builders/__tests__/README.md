# Builder tests

This directory contains focused tests for shared navigation builder mappings. `ModalOptionsMapper.test.tsx` checks the conversion of shared navigation options to native-stack options and the merge behavior for nested route overrides.

Keep tests here when they exercise builder-level behavior that is independent of a single navigator subfolder. Put tab rendering logic tests in `../tab/__tests__/` beside the tab logic they cover.

Prefer asserting observable mapped output and precedence. Avoid coupling tests to React Navigation internals or duplicating implementation details. When a builder change affects route rendering, option defaults, or nested composition, add the smallest regression test that captures that contract.

For repository test commands and setup, use the mobile app's package scripts and Jest configuration.
