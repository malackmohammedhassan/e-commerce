# Graphify + Memory OS Quick Start

## Overview

The enhanced Memory OS system is ready to support graphify development with:
- **RAG-powered retrieval** for fast, relevant context recall
- **Auto-save/auto-recall sessions** for continuity across work sessions
- **Large-context optimization** for building complex apps
- **Efficient memory** for obsidian vault integration

---

## 1. Initial Setup (One-Time)

### Initialize graphify in memory-os
```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js remember "graphify: Obsidian vault integration platform for multi-format document parsing and syncing" --source graphify-project --tags graphify,obsidian,vault
```

### Set graphify as current focus
```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js state update --focus "graphify: Obsidian vault integration and document parsing"
```

### Record initial architecture decisions
```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js state update \
  --decision "graphify: Use markdown chunking for obsidian vault" \
  --decision "graphify: Local embeddings for offline operation" \
  --decision "graphify: File-based sync for vault compatibility"
```

---

## 2. Start Your Graphify Session

At the beginning of each work session:

```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js session start --session-id graphify-session-$(Get-Date -Format yyyyMMdd)
```

**This automatically:**
- Creates a new session with timestamp
- Loads previous graphify context if < 24 hours old
- Prepares for auto-saving throughout the session

---

## 3. Work on Graphify with Enhanced Context

### Get RAG-optimized context for your current task
```bash
# For general graphify questions
cd e:\PROJECTS\memory-os
node ./src/cli.js rag-recall "graphify obsidian vault structure"

# For large, complex queries (best for app building)
node ./src/cli.js optimized-context "graphify complete architecture design with parser, sync, and plugin" --max-tokens 32000
```

### Remember important graphify decisions
```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js remember "Graphify vault parser: splits documents on H1 headers into chunks for embedding" --tags graphify,parser,chunks --source graphify-implementation
```

### Update project focus as you work
```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js state update --focus "graphify: Implementing obsidian plugin sync mechanism"
```

---

## 4. Checkpoint & Auto-Save During Session

When you complete a major feature or milestone:

```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js session auto-save "graphify: Completed vault metadata parser, ready for document chunking"
```

**This saves:**
- Your current context snapshot
- Query and results metadata  
- Timestamp for later recall
- Related entries created

---

## 5. End Your Session

Before ending work for the day or after completing a major feature:

```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js session end "graphify: Vault parser and metadata extraction complete, next: implement document chunking and embedding"
```

---

## Common Graphify Workflows

### Building a New Feature

```bash
# 1. Start session
node ./src/cli.js session start --session-id graphify-feature-$(date +%s)

# 2. Get context on related features
node ./src/cli.js rag-recall "graphify vault sync implementation"

# 3. Record your design decisions
node ./src/cli.js remember "graphify: New feature - real-time vault change detection using fs.watch"

# 4. Auto-save checkpoints
node ./src/cli.js session auto-save "graphify: Change detection implemented and tested"

# 5. End session
node ./src/cli.js session end "graphify: Real-time sync feature 70% complete, remaining: error handling"
```

### Large-Context App Building

```bash
# Get comprehensive context for large, complex work
node ./src/cli.js optimized-context "graphify architecture: vault structure, parser, chunks, embeddings, sync, plugin integration" --max-tokens 32000

# This provides:
# - Complete graphify architecture
# - All related decisions
# - Implementation details
# - Utilization metrics
```

### Debugging or Extending

```bash
# Find related code or previous solutions
node ./src/cli.js rag-recall "graphify error handling sync"

# Record debugging findings
node ./src/cli.js remember "graphify: Vault sync fails when file permissions denied - need permission check" --tags graphify,sync,bug

# Track resolution
node ./src/cli.js session auto-save "graphify: Fixed permission check for vault sync"
```

---

## Session History & Continuity

### View recent graphify sessions
```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js session history 10 | grep -i graphify
```

### Recall what was done yesterday
```bash
# This will auto-load the last context if < 24h old
node ./src/cli.js session start --session-id graphify-session-$(Get-Date -Format yyyyMMdd)
```

### Continue where you left off
```bash
# Session auto-recall loads previous work automatically
# Just start your session and your previous context loads!
node ./src/cli.js rag-recall "graphify what I was working on"
```

---

## Advanced: Multi-Project Sessions

If you're working on graphify and other projects:

```bash
# Graphify-specific session
node ./src/cli.js session start --session-id graphify-$(date +%s)

# Query graphify context
node ./src/cli.js rag-recall "graphify architecture"

# Work on graphify...

# When switching projects, end session
node ./src/cli.js session end "graphify: Parser complete"

# Start new project session
node ./src/cli.js session start --session-id otherproject-$(date +%s)
```

---

## Performance Tips for graphify

### For Fast Retrieval
- Use `rag-recall` instead of standard `recall`
- It's the same speed but with better relevance
- Session auto-save enables instant context recall

### For Large Contexts
- Use `optimized-context` with `--max-tokens 32000`
- Check the utilization % to see how much space you're using
- Truncation happens automatically at sentence boundaries

### For Session Continuity
- Auto-save frequently at feature checkpoints
- Sessions auto-recall if < 24 hours old
- No manual context loading needed

### For Memory Efficiency
- Memory system auto-cleans old sessions
- Keeps last 30 sessions by default
- Can configure with `cleanup-sessions --keep <number>`

---

## Integration Points

### From VS Code (when working on graphify)

In VS Code terminal in graphify directory:
```bash
# Query memory-os about graphify
cd ../memory-os && node ./src/cli.js rag-recall "graphify vault"

# Remember implementation detail
node ./src/cli.js remember "Graphify: Use node-obsidian library for vault parsing"
```

### Obsidian Vault Note-Taking

Store graphify development notes in Obsidian with memory-os:
```bash
# Remember a note from Obsidian vault
node ./src/cli.js remember "from vault: Graphify plugin architecture pattern from Obsidian community"

# Later, query that pattern
node ./src/cli.js rag-recall "graphify plugin architecture pattern"
```

---

## Quick Commands Reference

| Command | Purpose |
|---------|---------|
| `session start` | Begin session with auto-recall |
| `session auto-save "desc"` | Checkpoint progress |
| `session end "summary"` | End session properly |
| `rag-recall "query"` | Fast, relevant search |
| `optimized-context "query"` | Large context w/ optimization |
| `remember "fact"` | Store graphify finding |
| `state update --focus "..."` | Update current work |
| `session history 10` | View recent sessions |

---

## Troubleshooting

### Session not auto-recalling
- Check session is < 24 hours old: `session history`
- Session must have same ID or be auto-start within 24h

### Context seems truncated
- Use `optimized-context` instead of `context`
- Check utilization % in output
- Increase `--max-tokens` if needed

### Can't find graphify-related memories
- Use `rag-recall` (better ranking)
- Include tags: `rag-recall "graphify obsidian"`
- Check `session history` for past context

---

## Next Steps

1. ✅ Enhanced memory-os is ready
2. ✅ RAG retrieval: BM25 ranking for better results
3. ✅ Session management: Auto-save, auto-recall
4. ✅ Large context: 32K tokens for complex scenarios

**You can now:**
- Build graphify with continuous session memory
- Auto-save progress at major checkpoints
- Resume work with automatic context recall
- Efficiently manage large app building with optimized contexts
- Track all graphify decisions and implementations

**Start your first session:**
```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js session start --session-id graphify-session-1
```

Ready to build graphify with Memory OS! 🚀
