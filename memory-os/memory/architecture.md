# Architecture Memory

- One unified memory OS
- Filesystem memory is the durable truth layer
- Markdown docs store stable project rules
- Retrieval is modular and mode-driven
- Vector search is a retrieval enhancement, not the memory itself

## AUTO-MEMORY (Session Start Protocol)

Claude Code MUST automatically run on every session start:

1. `cd memory-os && node ./src/cli.js context "project session history"`
2. `cd memory-os && node ./src/cli.js episodes list`
3. `cd memory-os && node ./src/cli.js status`

This loads previous context before making any changes.

## Auto-Save During Session

Claude Code automatically:
- Remember decisions: `node ./src/cli.js remember "decision/fact"`
- Record milestones: `node ./src/cli.js episodes add "title" --text "details"`
- Store what was done, why, and any decisions after each significant task

No manual commands needed - system auto-saves everything to filesystem.