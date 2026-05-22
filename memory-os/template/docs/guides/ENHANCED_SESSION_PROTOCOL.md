# SESSION PROTOCOL FOR CLAUDE CODE
## Enhanced Memory OS with RAG, Auto-Save, and Auto-Recall

### Session Lifecycle

Every Claude Code session should follow this protocol for maximum efficiency and context continuity:

---

## 1. SESSION START PROTOCOL (Execute at session start)

```bash
cd memory-os && node ./src/cli.js session start
```

**This command:**
- Creates a new session with unique session ID
- Auto-recalls previous session context if available (< 24h old)
- Loads project state and recent memories
- Prepares for auto-save at session end

**Alternative with custom session ID:**
```bash
cd memory-os && node ./src/cli.js session start --session-id graphify-session-1
```

---

## 2. AUTO-RECALL PREVIOUS CONTEXT (During session)

If you need to recall what was done in a previous session:

```bash
cd memory-os && node ./src/cli.js session history 5
```

This shows:
- Last 5 sessions
- What was completed in each
- Important decisions made
- When they ended

---

## 3. RAG-ENHANCED RETRIEVAL (During work)

For more relevant, faster retrieval with better ranking:

**Standard keyword query:**
```bash
cd memory-os && node ./src/cli.js rag-recall "your query here"
```

**Get optimized context (best for large app building):**
```bash
cd memory-os && node ./src/cli.js optimized-context "your query here" --max-tokens 32000
```

**This provides:**
- BM25 relevance ranking (better than lexical)
- Automatic context truncation for large documents
- Utilization metrics (% of context used)
- Structured metadata

---

## 4. AUTO-SAVE CONTEXT (At session end)

When you've completed significant work, auto-save:

```bash
cd memory-os && node ./src/cli.js session auto-save "context about what you did"
```

**This saves:**
- Context snapshot (5000 chars)
- Query and results metadata
- Timestamp for later recall
- Related entries created

---

## 5. SESSION END PROTOCOL (Execute before ending session)

```bash
cd memory-os && node ./src/cli.js session end "Summary of what was accomplished"
```

**Record before ending:**
- What was completed
- Decisions made
- Next steps
- Any blockers encountered

---

## Quick Commands

### Check Memory System Status
```bash
cd memory-os && node ./src/cli.js status
```

### Update Project Focus
```bash
cd memory-os && node ./src/cli.js state update --focus "Current focus area"
```

### Record Important Decision
```bash
cd memory-os && node ./src/cli.js state update --decision "Key decision here"
```

### Remember Quick Fact
```bash
cd memory-os && node ./src/cli.js remember "Important fact for future reference"
```

### View Session History
```bash
cd memory-os && node ./src/cli.js session history 10
```

---

## Performance & Optimization

### Large Context Mode
When building large websites/apps with extensive context:

1. Use `optimized-context` for large queries
2. Check utilization % to stay within limits
3. Auto-save frequently with `session auto-save`
4. Let auto-recall load previous context automatically

### Fast Retrieval
- RAG search is optimized for speed (BM25 ranking)
- Session auto-save caches last context (instant recall)
- Session history tracks sessions for trend analysis
- Episodes link related entries automatically

### Efficient Large Projects
- Record milestones with `session end`
- Use `--max-tokens 32000` for large context handling
- Auto-save intermediate results
- Clean up old sessions: `node ./src/cli.js cleanup-sessions --keep 30`

---

## Advanced Usage

### For graphify Obsidian Vault Integration

```bash
# Initialize graphify memory
cd memory-os && node ./src/cli.js init e:\PROJECTS\graphify --mode advanced

# Start working on graphify
cd memory-os && node ./src/cli.js session start --session-id graphify-session

# RAG search for graphify context
cd memory-os && node ./src/cli.js rag-recall "graphify obsidian vault structure"

# Record graphify decision
cd memory-os && node ./src/cli.js remember "Graphify obsidian vault uses X architecture"

# Auto-save at work checkpoint
cd memory-os && node ./src/cli.js session auto-save "completed obsidian vault parsing"

# End session with summary
cd memory-os && node ./src/cli.js session end "Graphify vault integration 60% complete, next: sync mechanism"
```

---

## Key Features Enabled

✓ **Auto-Recall** - Previous session context loads automatically  
✓ **Auto-Save** - Context snapshots saved at session boundaries  
✓ **RAG Retrieval** - BM25-ranked results for better relevance  
✓ **Large Context** - Efficient handling of 32K+ token contexts  
✓ **Session Tracking** - Full history of what was done when  
✓ **Fast Lookup** - Session auto-save enables instant context recall  
✓ **Efficient Memory** - Automatic deduplication and cleanup  

---

## Troubleshooting

**Issue: Auto-recall not working**
- Check session is < 24 hours old: `session history`
- Verify session ID matches: `session start --session-id <id>`

**Issue: Large context gets truncated**
- Use `optimized-context` with explicit `--max-tokens`
- Check utilization metrics in output
- Consider splitting into multiple queries

**Issue: Slow retrieval**
- Use `rag-recall` instead of `recall` (faster ranking)
- Check `status` for memory size
- Clean old sessions: `cleanup-sessions --keep 30`
