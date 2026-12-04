# Tab builder logic tests

`TabBuilderLogic.test.ts` covers the pure route and tab-bar decisions used by the tab builder: root route indexing, visibility defaults, filtering, submenu resolution, and parent-tab selection.

Keep decision logic tests here. These tests should not need to render React Navigation or mount the shared tab bar. When changing `TabBuilderLogic.ts`, add cases for both the expected path and meaningful edge cases such as an unknown route, a missing submenu, or no configured root child.

See the parent [`tab/README.md`](../README.md) for the behavior contract and [`skills.md`](./skills.md) for test-writing guidance.
