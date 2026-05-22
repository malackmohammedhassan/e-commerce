# Memory OS Starter

Copy this folder into a repository root to add the unified memory operating system.

## Included

- `CLAUDE.md` for workflow rules
- `memory/` for durable markdown knowledge
- `docs/` for architecture, runtime, capacity, integration, performance, testing, and agent protocol docs
- `src/` for the unified CLI and memory layers
- `scripts/install.js` for copying the full starter into another repo

## Use

```bash
node ./src/cli.js init --mode hybrid
node ./src/cli.js remember "important architecture decision"
node ./src/cli.js context "architecture decision"
node ./src/cli.js graph status
node ./src/cli.js uninstall plan delete
```

## Standalone verification

Run the harness before copying this template into another repository:

```bash
node ./harness/run.js
node --test ./tests
```

## Modes

- `local` for filesystem, markdown, and lexical retrieval
- `hybrid` for local memory plus vector retrieval
- `advanced` for local memory, vector retrieval, episodes, and graph traversal

## Completion status

The unified starter is complete for the local-first phase:

- one CLI
- one agent protocol
- layered retrieval
- optional vector memory
- episode support
- graph traversal and path inspection
- guarded uninstall and migration plans
- harness and tests
- copyable repo template

## Install into a repo

```bash
node ./scripts/install.js path-to-target-repo
```
