# Runtime Memory

- Initialize with `node ./src/cli.js init`
- Store durable facts with `remember`
- Ingest markdown with `ingest`
- Use `recall` for retrieval
- Use `context` before larger changes

## Auto-Memory Protocol (Session Start)

EVERY session MUST start by running:

```bash
cd memory-os
node ./src/cli.js context "project session history"
node ./src/cli.js episodes list
node ./src/cli.js status
```

This is now INCLUDED in CLAUDE.md - Claude Code reads it automatically.

## Auto-Save (During Session)

After each task, ALWAYS run:
```bash
node ./src/cli.js remember "what was done, why, decisions"
node ./src/cli.js episodes add "milestone" --text "details"
```

The system persists to filesystem after every remember/episode command.