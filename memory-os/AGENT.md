# AGENT.md — Memory OS Quick Reference

Every AI agent working in a project that uses memory-os should follow this protocol.

## Session Start (run every session)
```bash
node ./src/cli.js session start
node ./src/cli.js context "current work focus"
node ./src/cli.js status
```

## During Session — Save Decisions
```bash
node ./src/cli.js remember "decision or fact here"
node ./src/cli.js state update --focus "what you're doing now"
```

## Recall
```bash
node ./src/cli.js rag-recall "query"          # BM25 ranked search
node ./src/cli.js context "query"             # full context bundle
node ./src/cli.js optimized-context "query"  # 32K token budget
```

## Session End — Always summarize
```bash
node ./src/cli.js session end "summary of what was built or decided"
```

## Obsidian Export — Generate visual vault
```bash
node ./src/cli.js obsidian-export
# Opens as Obsidian vault at: memory-os/obsidian/
```

## What's New
```bash
node ./src/cli.js whats-new
```

## Rules
- Run `session start` before any work — enables auto-recall of last session (<24h)
- `remember` every architectural decision, fix, or non-obvious fact
- `session end` before closing — saves to `last-session.json` for next auto-recall
- Never delete `.memory-os/entries/` — they are append-only and permanent
- Re-export Obsidian vault after new memories to keep it in sync
