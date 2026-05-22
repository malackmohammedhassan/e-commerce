# Memory OS

Memory OS is the unified memory operating system for project continuity.

It combines filesystem persistence, markdown memory, lexical retrieval, optional vector retrieval, optional graph-ready episodes, and a single agent protocol under one CLI.

## Modes

| Mode     | Enabled                                                     |
| -------- | ----------------------------------------------------------- |
| local    | filesystem + markdown + lexical retrieval                   |
| hybrid   | filesystem + markdown + lexical + vector retrieval          |
| advanced | filesystem + markdown + lexical + vector + episodes + graph |

## What it is for

- Claude Code and other agentic workflows
- long-running project continuity
- architecture and design memory
- semantic recall when needed
- future vector or graph upgrades without changing the protocol

## Quick start

```bash
cd memory-os
node ./src/cli.js init --mode hybrid
node ./src/cli.js remember "architecture decisions live here"
node ./src/cli.js context "project structure and motion rules"
node ./src/cli.js graph status
node ./src/cli.js uninstall plan delete
```

## Completion status

The unified standalone OS is complete for the local-first phase:

- single CLI
- single agent protocol
- layered core memory
- lexical, vector, and hybrid retrieval
- episode registry
- graph traversal and path inspection
- guarded uninstall and migration plans
- harness and tests
- copyable template
