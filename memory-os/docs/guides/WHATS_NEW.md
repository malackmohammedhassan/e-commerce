# What's New in Memory OS v2.1.0

## New Features

### 1. Obsidian Export (`obsidian-export`)
Converts all your memories into a proper Obsidian vault inside `memory-os/obsidian/`.
```bash
node ./src/cli.js obsidian-export
```
Then open `memory-os/obsidian/` as an Obsidian vault to get graph view, search, and visual linking of all memories.

### 2. RAG Search (`rag-recall`)
BM25-ranked search across all memory entries — more accurate than basic recall.
```bash
node ./src/cli.js rag-recall "your query"
```

### 3. Session Management (`session start/end/history`)
Track work across conversations with auto-recall of previous context (within 24h).
```bash
node ./src/cli.js session start          # start + auto-recall last session
node ./src/cli.js session end "summary"  # save for next session's recall
node ./src/cli.js session history        # see all past sessions
```

### 4. Optimized Context (`optimized-context`)
Builds a 32K-token context bundle using RAG retrieval — best for feeding Claude.
```bash
node ./src/cli.js optimized-context "current task query"
```

### 5. Large Context Handler
Automatically chunks and deduplicates results to stay within token limits.

### 6. Project State (`state` / `state update`)
Persist current focus, completed tasks, and decisions across sessions.
```bash
node ./src/cli.js state
node ./src/cli.js state update --focus "building HRM module" --decision "use Prisma 5.22"
```

---

## Setup Steps for This Version

After updating, run these once per project:

```bash
# 1. Verify update installed correctly
node ./src/cli.js version

# 2. Start using sessions (do this at the start of every Claude session)
node ./src/cli.js session start

# 3. Generate your Obsidian vault
node ./src/cli.js obsidian-export
# Then open memory-os/obsidian/ in Obsidian as a vault

# 4. Set your current project state
node ./src/cli.js state update --focus "your current focus" --next "next task"
```

---

## Bug Fixes in This Release
- **Auto-recall fixed**: Previous version looked at current session (empty) instead of last completed session. Now correctly recalls last session context if < 24h old.
- **Obsidian path fixed**: Vault now exports to `memory-os/obsidian/` (inside memory-os) not project root.
