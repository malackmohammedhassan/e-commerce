# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## AUTO-MEMORY SYSTEM (Session Start Protocol)

**On every session start, Claude Code MUST:**

1. Run: `cd memory-os && node ./src/cli.js context "project session history"` to load previous context
2. Run: `cd memory-os && node ./src/cli.js episodes list` to get session history
3. Run: `cd memory-os && node ./src/cli.js status` to check current state
4. Use retrieved context to understand project history before making changes

**During session, Claude Code MUST automatically:**

- Remember important decisions with: `node ./src/cli.js remember "decision or fact"`
- Record milestones with: `node ./src/cli.js episodes add "milestone title" --text "details"`
- After each significant task, store: what was done, why, and any decisions made

---

## Memory OS

This project uses the unified local memory operating system in `memory-os/`.

Use these commands from the project root:

### Essential Commands

```bash
# Initialize (first time only)
cd memory-os && node ./src/cli.js init --mode advanced

# Store a memory
node ./src/cli.js remember "your text here"

# Retrieve memories
node ./src/cli.js recall "query"
node ./src/cli.js context "query"

# Check system status
node ./src/cli.js status

# Episode tracking (advanced mode)
node ./src/cli.js episodes list

# Graph traversal (advanced mode)
node ./src/cli.js graph status
```

### Quick Commands (npm scripts)

Add to your project's `package.json` for easier access:

```bash
npm run memory:init      # Initialize memory system
npm run memory:status    # Check memory status
npm run memory:remember  # Store a memory
npm run memory:context    # Get context
npm run memory:recall    # Retrieve memories
npm run memory:episodes  # List episodes
npm run memory:graph     # Check graph
```

---

## Claude Workflow

Memory exists locally in this repository.

### Rules

- Read `memory-os/docs/architecture.md`, `memory-os/docs/runtime.md`, and `memory-os/docs/agent-protocol.md` first.
- Store durable facts in `memory-os/memory/*.md`.
- Store active facts or decisions with `node ./src/cli.js remember "..."`.
- Use `node ./src/cli.js context "query"` before major changes.
- Do not create external memory paths.

---

## Architecture

The system uses layered capabilities that activate based on mode:

| Layer | Purpose |
|-------|---------|
| **Filesystem memory** | Durable storage - all entries persist to `.memory-os/` |
| **Markdown memory** | Human-authored docs in `memory/*.md` for architecture/rules |
| **Memory registry** | Tracks entries, tags, backlinks, timestamps |
| **Context builder** | Assembles prompt-ready bundles from ranked results |

**Mode activation:**
- `local`: filesystem + markdown + lexical
- `hybrid`: + vector retrieval
- `advanced`: + episodes + graph traversal

---

## Key Source Files

- `memory-os/src/cli.js` - Main CLI entry point
- `memory-os/src/memory-os.js` - Core orchestration
- `memory-os/src/memory-registry.js` - Entry tracking
- `memory-os/src/context-builder.js` - Prompt bundle assembly
- `memory-os/src/retrieval/` - Lexical, vector, hybrid search modules
- `memory-os/src/embeddings/` - Local embedding generation
- `memory-os/src/vector-db/` - Vector storage backends
- `memory-os/src/graph-memory.js` - Episode graph (advanced mode)

---

## Documentation

- `memory-os/docs/architecture.md` - System design details
- `memory-os/docs/runtime.md` - File structure and commands
- `memory-os/docs/agent-protocol.md` - How agents interact with memory
- `memory-os/memory/*.md` - Project-specific memory files
- `memory-os/template/` - Copyable starter for new projects

---

## Claude Code Memory Bridge (Programmatic)

You can also use Memory OS programmatically in your code:

```javascript
import { MemoryOS } from './memory-os/src/memory-os.js';

const memory = new MemoryOS({ rootDir: '/path/to/project' });
await memory.init({ mode: 'advanced' });

// Store a memory
await memory.remember({ text: 'Architecture decision here' });

// Retrieve context
const context = await memory.buildContext('architecture');
console.log(context.context);
```

### API Methods

- `remember(text, { tags, type, id })` — Store a finding or decision
- `recall(query, { limit })` — Retrieve related memories
- `context(query)` — Get full context (results + episodes + graph)
- `addEpisode(title, { text, tags, links })` — Record a milestone
- `status()` — Check memory stats
- `graphNeighbors(nodeId, depth)` — Inspect relationships
- `graphPath(fromId, toId)` — Find a connection in the graph
- `listEntries()` / `listEpisodes()` — Get all stored items