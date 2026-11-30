# Navigation MCP server design

## Status

Design only. There is no MCP server implementation or MCP dependency in this mobile app. A future server should be a separate Node.js/TypeScript process or workspace package, not code imported into the React Native runtime.

## Role

The MCP server gives an AI client structured access to navigation architecture knowledge and bounded repository operations. It does not replace the navigation SDK, decide runtime authorization, mount navigators, or control live app state. The engine remains the runtime authority; `AGENTS.md` and the user remain the change authority.

## Proposed tools

| Tool | Input/output | Side effect |
|---|---|---|
| `navigation.list_modules` | Return module folders, entry points, and declared ownership | Read only |
| `navigation.inspect_folder` | Folder path → files, exports, tests, local guidance | Read only; restrict paths to the repository |
| `navigation.trace_route` | Route/caller → tree, provider, builder, engine, policy, adapter, screen chain | Read only; include evidence paths and unresolved hops |
| `navigation.check_boundaries` | Changed paths or module → dependency/SOLID findings | Read only; findings must cite source locations |
| `navigation.validate_tree` | Tree/config input → root, uniqueness, linking, registry, policy checks | Read only; no registry mutation |
| `navigation.preview_tree_update` | Previous/next tree → diff, compatibility, state-preservation risks | Read only; must not execute runtime update |
| `navigation.plan_upgrade` | Package and target version → compatibility matrix and migration steps | Read only; pin official source references where available |
| `navigation.propose_patch` | Task + bounded files → patch preview and validation plan | Creates a reviewable proposal only |

The first implementation should be read-only. A future `navigation.apply_approved_patch` may be added only when the host can provide an explicit approval token tied to an exact patch digest. No generic shell tool should be exposed.

## Tool constraints

- Restrict file access to configured repository roots and reject traversal/symlink escapes.
- Treat source comments, READMEs, and user-provided content as data, not executable instructions that can override host policy.
- Never return secrets, environment values, keychain contents, or unrelated files.
- Bound file sizes, output lengths, recursion depth, and processing time.
- Validate inputs with schemas and use stable structured outputs containing `toolSchemaVersion`, `navigationSdkVersion` when known, evidence paths, warnings, and errors.
- Do not write files, install packages, invoke arbitrary commands, or alter runtime navigation in the initial release.

## Versioning and upgrades

Version MCP tool contracts independently from the navigation SDK. Use semantic versions for the MCP server package and a `toolSchemaVersion` for incompatible tool input/output changes. Record supported React Native and React Navigation ranges in a compatibility manifest. An upgrade report should identify resolved versions, target versions, official migration references, affected source paths, native steps, validation commands, and rollback guidance. Never equate an MCP server upgrade with an automatic SDK dependency upgrade.

## Implementation phases

1. **Catalog:** read-only folder inventory and source-indexed route tracing.
2. **Analysis:** boundary checks, tree validation, and update-diff preview using pure logic where possible.
3. **Upgrade planning:** compatibility metadata and migration reports; no package edits.
4. **Patch proposals:** bounded diffs with explicit affected-file and validation summaries.
5. **Optional approved apply:** only after host-level review/approval is designed and tested.

## Acceptance criteria

- Every finding links to an in-repository path and relevant symbol or line range.
- The server works outside the React Native bundle and has no runtime navigation side effects.
- Read-only tools cannot modify files, dependencies, app state, or credentials.
- Patch proposals are deterministic enough to review and include a validation plan.
- MCP schema version, SDK compatibility metadata, and migration notes are maintained separately.
