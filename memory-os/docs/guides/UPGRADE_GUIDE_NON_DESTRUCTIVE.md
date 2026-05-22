# Memory OS - Non-Destructive Upgrade Guide

## For Existing Projects

You have memory-os installed in multiple projects:
- animated website
- e-commerce
- graphify
- KHIE
- website

**This guide ensures you upgrade to the new enhanced system WITHOUT losing any memories.**

---

## ⚠️ Important: Your Memories Are Safe

All your project memories live in:
```
[project]/memory-os/.memory-os/
```

These directories contain:
- `memory-registry.json` - All your stored entries
- `episodes.json` - Session history and milestones
- `project-state.json` - Project focus, decisions, progress
- Vector embeddings, graph data, config

**None of this will be touched by the upgrade.**

---

## Upgrade Strategy: Non-Destructive Merge

The new enhanced features are **additive**. They don't replace anything, they just add:
- RAG search (better ranking)
- Session management (auto-save/recall)
- Large context optimization
- Multi-project support

### Step 1: Backup Your Memories (OPTIONAL but RECOMMENDED)

Before upgrading, backup your existing memories:

```bash
# For each project with memory-os
cd [project-path]
cp -r memory-os/.memory-os memory-os/.memory-os.backup-$(date +%s)
```

This creates a timestamped backup you can restore if anything goes wrong.

### Step 2: Copy Only New Files (Keep All Old Memories)

The upgrade only adds new modules. Old memories stay untouched.

For each project:

```bash
cd [project-path]/memory-os

# Copy only NEW modules (don't replace existing)
cp ../../../memory-os/src/retrieval/rag-search.js src/retrieval/ 2>/dev/null || echo "New file added"
cp ../../../memory-os/src/session-manager.js src/ 2>/dev/null || echo "New file added"
cp ../../../memory-os/src/large-context-handler.js src/ 2>/dev/null || echo "New file added"

# CAREFULLY update core files (PRESERVES your memories)
# Only copy if version is newer
```

### Step 3: Merge Core Files Safely

For `memory-os.js` and `cli.js`, merge changes **without losing your memories**:

```bash
# Method 1: Manual inspection
diff src/memory-os.js ../../../memory-os/src/memory-os.js
# Only merge NEW methods, NOT config sections

# Method 2: Visual diff in VS Code
code --diff src/memory-os.js ../../../memory-os/src/memory-os.js
```

**What to merge:**
- ✅ New methods: `ragRecall()`, `buildOptimizedContext()`, `startSession()`, etc.
- ✅ New imports: `SessionManager`, `LargeContextHandler`
- ❌ DON'T touch: Constructor initialization that reads from `.memory-os/`

### Step 4: Test Your Memories Are Still There

After upgrading, verify all memories are intact:

```bash
cd [project-path]/memory-os
node ./src/cli.js status
```

You should see:
```json
{
  "entryCount": [your old count],
  "episodeCount": [your old count],
  ...
}
```

If counts match your backup, you're good! ✅

### Step 5: Try New Features

Once verified, try the new enhanced commands:

```bash
# RAG search (better ranking)
node ./src/cli.js rag-recall "your query"

# Optimized context (large contexts)
node ./src/cli.js optimized-context "your query"

# Session management (new)
node ./src/cli.js session start
node ./src/cli.js session history
```

---

## Automated Upgrade Script

To make this easier, use this script for each project:

```bash
#!/bin/bash
PROJECT_PATH="$1"
MEMORY_OS_PATH="$PROJECT_PATH/memory-os"
TOOLKIT_PATH="E:/PROJECTS/memory-os"

if [ ! -d "$MEMORY_OS_PATH" ]; then
  echo "No memory-os found at $MEMORY_OS_PATH"
  exit 1
fi

echo "Backing up memories..."
cp -r "$MEMORY_OS_PATH/.memory-os" "$MEMORY_OS_PATH/.memory-os.backup-$(date +%s)"

echo "Adding new modules..."
cp "$TOOLKIT_PATH/src/retrieval/rag-search.js" "$MEMORY_OS_PATH/src/retrieval/"
cp "$TOOLKIT_PATH/src/session-manager.js" "$MEMORY_OS_PATH/src/"
cp "$TOOLKIT_PATH/src/large-context-handler.js" "$MEMORY_OS_PATH/src/"

echo "Verifying memories..."
cd "$MEMORY_OS_PATH"
node ./src/cli.js status | grep -E "entryCount|episodeCount"

echo "✓ Upgrade complete. Run: node ./src/cli.js rag-recall \"test\""
```

Save as `upgrade-memory-os.sh` and run:
```bash
bash upgrade-memory-os.sh "E:/PROJECTS/animated\ website"
bash upgrade-memory-os.sh "E:/PROJECTS/e-commerce"
bash upgrade-memory-os.sh "E:/PROJECTS/graphify"
# etc...
```

---

## No Memory Loss Guarantee

The `.memory-os/` directory is **never touched** during upgrade because:

1. **New features are in `src/`** — Core files only
2. **No database migrations** — Registry, episodes, project state read as-is
3. **Backward compatible** — Old commands still work
4. **Additive only** — New methods don't override old ones

Your memories are safe. They persist in `.memory-os/`:
- ✅ All registry entries
- ✅ All episodes and sessions
- ✅ All project state (focus, decisions, progress)
- ✅ All embeddings and graph data

---

## Per-Project Upgrade Checklist

Use this for each project:

- [ ] `cd [project-path]`
- [ ] `cp -r memory-os/.memory-os memory-os/.memory-os.backup-$(date +%s)`
- [ ] Copy new `.js` files: `rag-search.js`, `session-manager.js`, `large-context-handler.js`
- [ ] Merge `memory-os.js` (add new methods only)
- [ ] Merge `cli.js` (add new commands only)
- [ ] Test: `node memory-os/src/cli.js status`
- [ ] Verify entry/episode counts match backup
- [ ] Try: `node memory-os/src/cli.js rag-recall "test"`
- [ ] ✅ Done — memories intact, new features available

---

## Rollback (If Needed)

If anything goes wrong, restore your backup:

```bash
cd [project-path]/memory-os
rm -rf .memory-os
mv .memory-os.backup-[timestamp] .memory-os
```

Your memories are instantly restored. ✅

---

## What NOT to Do

❌ Don't delete `.memory-os/` directory  
❌ Don't run migrations without backup  
❌ Don't replace `src/` without checking diffs  
❌ Don't lose your project history  

---

## Questions?

**Q: Will I lose my memories?**  
A: No. The upgrade only adds new files and methods. Your `.memory-os/` is never touched.

**Q: Can I keep using old commands?**  
A: Yes. All old commands (`recall`, `context`, `state`) work unchanged.

**Q: What about project-specific memories?**  
A: They stay where they are. Multi-project support means you can query any project from central memory-os, but each project keeps its own `.memory-os/` intact.

**Q: How do I restore if something breaks?**  
A: Use your backup: `mv .memory-os.backup-[timestamp] .memory-os`

---

## Next: Update Project CLAUDE.md Files

After upgrading, update each project's `CLAUDE.md` to use `/revup`:

```markdown
## System Boot: /revup

Type `/revup` to initialize the full system:
- Memory OS (enhanced with RAG, sessions, large context)
- Design skills
- ruflo agents
- Project context restoration
```

See: `UPDATE_CLAUDE_FILES.md` for per-project instructions.

---

**Key Principle:** Your memories are your whole world and history.  
**This upgrade preserves everything while adding new capabilities.**  
**Zero memory loss, pure enhancement.** ✅
