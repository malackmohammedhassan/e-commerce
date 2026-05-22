# Claude Workflow

Memory exists locally in this repository.

## Rules

- Read `docs/architecture.md`, `docs/runtime.md`, and `docs/agent-protocol.md` first.
- Store durable facts in `memory/*.md`.
- Store active facts or decisions with `node ./src/cli.js remember "..."`.
- Use `node ./src/cli.js context "query"` before major changes.
- Use `node ./src/cli.js graph status` and `node ./src/cli.js graph path <fromId> <toId>` when inspecting relationships.
- Use `node ./src/cli.js uninstall plan delete` before moving or deleting memory assets.
- Do not create external memory paths.
