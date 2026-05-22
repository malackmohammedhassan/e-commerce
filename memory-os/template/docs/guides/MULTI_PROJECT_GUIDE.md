# Multi-Project Memory Management

Memory OS now supports managing multiple projects from a central location. This is ideal for handling multiple projects (like graphify) with separate memory contexts while sharing the same memory system.

## Project Directory Structure

```
memory-os/
  projects/
    graphify/           ← graphify Obsidian vault project
      context.json     ← project-specific context
      notes/           ← project notes and decisions
      memory/          ← project-specific memory entries
    other-project/     ← future projects
```

## Setting Up a Project

### 1. Create Project Directory
```bash
cd e:\PROJECTS\memory-os
mkdir -p projects\graphify\memory
mkdir -p projects\graphify\notes
```

### 2. Initialize Project Context
```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js remember "graphify project: Obsidian vault integration for multi-format document parsing" --source "graphify-project"
```

### 3. Store Project-Specific Focus
```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js state update --focus "graphify: Obsidian vault integration with document parsing"
```

## Using Memory OS for Multiple Projects

### Project-Specific Queries
When working on graphify, tag your queries:
```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js rag-recall "graphify obsidian vault structure"
node ./src/cli.js rag-recall "graphify document parser implementation"
```

### Project-Specific Sessions
Start sessions with project identification:
```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js session start --session-id graphify-session-20250520
```

### Store Project Decisions
```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js state update \
  --decision "graphify: Use .md chunks for obsidian vault" \
  --decision "graphify: Auto-embed with local embeddings"
```

### Project Notes
Store detailed project notes:
```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js remember "Graphify architecture: Main entry → Parser → Storage → Sync → Obsidian Plugin" \
  --source graphify-notes \
  --tags graphify,architecture,obsidian
```

## Multi-Project Commands

### View All Projects
```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js recall "project" | grep -E "source|tags"
```

### Get Project Status
```bash
cd e:\PROJECTS\memory-os
node ./src/cli.js status
```

### Project-Specific History
```bash
cd e:\PROJECTS\memory-os
# All graphify sessions
node ./src/cli.js session history | grep -i graphify

# Recent graphify work
node ./src/cli.js rag-recall "graphify recent work"
```

## Integration Points

### From graphify Repository
When working in e:\PROJECTS\graphify:
```bash
# Query memory-os about graphify
cd e:\PROJECTS\graphify
node ../memory-os/src/cli.js rag-recall "graphify obsidian vault"

# Record progress in memory-os
node ../memory-os/src/cli.js remember "Added parser for vault metadata"
```

### Symlink Option (Advanced)
Create a symlink for easier access:
```bash
# Windows PowerShell (admin)
New-Item -ItemType SymbolicLink -Path "e:\PROJECTS\graphify\memory-os" -Target "e:\PROJECTS\memory-os"

# Then from graphify:
cd memory-os
node ./src/cli.js rag-recall "graphify vault structure"
```

## Best Practices for Multi-Project Management

1. **Use Consistent Tags**
   - All graphify memories: tag with "graphify"
   - Easy filtering and searching

2. **Session Naming Convention**
   - `graphify-session-20250520`
   - `project-name-session-YYYYMMDD`

3. **Source Attribution**
   - Tag all entries with project source
   - Makes retrieval more accurate

4. **Regular Auto-Save**
   - End-of-day: `session auto-save "graphify end-of-day checkpoint"`
   - End-of-feature: `session auto-save "graphify feature: obsidian parser complete"`

5. **Shared Knowledge**
   - Record patterns, solutions, architectures
   - Reuse across projects
   - Tag broadly when knowledge is general

## RAG Benefits for Multi-Project Work

With the enhanced RAG retrieval:
- **Better Relevance**: BM25 ranking finds exactly what you need
- **Fast Lookup**: Session auto-save enables instant recall
- **Cross-Project Patterns**: Discover shared architecture lessons
- **Large Context**: Handle complex multi-project scenarios

## Cleanup and Maintenance

### Keep Sessions Healthy
```bash
cd memory-os
# Keep last 50 sessions (default 30)
node ./src/cli.js cleanup-sessions --keep 50
```

### Archive Old Projects
```bash
# List all projects
node ./src/cli.js recall "project"

# Archive graphify when complete
node ./src/cli.js remember "ARCHIVED: graphify project completed 2025-05-20" \
  --tags archived,graphify
```

## Next Steps for graphify

1. ✅ Initialize graphify in memory-os
2. ✅ Store graphify architecture decisions
3. ✅ Use RAG-recall for graphify context
4. ✅ Auto-save graphify session progress
5. ✅ Build large graphify app with efficient context

Ready to manage graphify with optimized retrieval, auto-save, and session continuity!
