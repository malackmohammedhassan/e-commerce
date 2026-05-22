# Agent Protocol

Use this text when telling any AI agent that memory is enabled:

> Memory exists locally in this repository. Use the memory CLI and the memory docs. Store durable project facts in `memory/*.md`. Store active facts or decisions with `node ./src/cli.js remember "..."`. Use `node ./src/cli.js context "query"` before large edits. Do not create external memory paths or bypass the memory system.

## Session Start Protocol (AUTO-MEMORY)

EVERY session MUST start with these commands IN ORDER:

```bash
cd memory-os
node ./src/cli.js context "project session history"
node ./src/cli.js episodes list
node ./src/cli.js status
```

This is now mandatory - Claude Code reads CLAUDE.md on session start which includes these instructions.

## Agent rules

- Read memory docs before editing
- Store durable facts in markdown memory files
- Store active facts in the runtime store
- Use the single CLI for all memory operations
- Do not care whether retrieval is lexical, vector, or hybrid
- **ALWAYS run session start protocol on every new session**
- **ALWAYS auto-save decisions during session**
