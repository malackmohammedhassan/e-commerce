# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## SYSTEM ACTIVATION

**When the user types `::REVUP::IGNITE`:**
1. Run the boot script: `bash E:/PROJECTS/ai-toolkit/scripts/boot.sh "E:/PROJECTS/e-commerce"`
2. Fix any components the script reports as failed (see `docs/system.md` Sections 2-3 for guidance)
3. Report full system readiness to the user
4. Ask: *"What are we building?"*

If the project is new and the system hasn't been built yet, the boot script auto-creates all missing infrastructure (toolkit, skills, MCP configs).

## AUTO-MEMORY SYSTEM

**On every session start, Claude Code MUST:**
1. Run: `cd memory-os && node ./src/cli.js context "project session history"` to load previous context
2. Run: `cd memory-os && node ./src/cli.js episodes list` to get session history
3. Run: `cd memory-os && node ./src/cli.js status` to check current state
4. Use retrieved context to understand project history before making changes

**During session, Claude Code MUST automatically:**
- Remember important decisions with: `node ./src/cli.js remember "decision or fact"`
- Record milestones with: `node ./src/cli.js episodes add "milestone title" --text "details"`
- After each significant task, store: what was done, why, and any decisions made

## Project Overview

Memory OS is a unified, local-first memory operating system for AI agent workflows. It combines filesystem persistence, markdown memory, lexical/vector retrieval, and optional graph-based episode tracking under a single CLI.

## Common Commands

All commands run from the `memory-os/` subdirectory:

```bash
cd memory-os

# Initialize the memory system
node ./src/cli.js init --mode hybrid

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
node ./src/cli.js graph path <fromId> <toId>
```

Or use npm scripts from `memory-os/`:

```bash
npm run start        # Same as: node ./src/cli.js
npm run demo         # Shows status
npm run test         # Run test suite
npm run lint         # Syntax check
npm run harness      # Run validation harness
```

## Architecture

The system uses layered capabilities that activate based on mode:

| Layer | Purpose |
|-------|---------|
| **Filesystem memory** | Durable storage - all entries persist to `.memory-os/` |
| **Markdown memory** | Human-authored docs in `memory/*.md` for architecture/rules |
| **Memory registry** | Tracks entries, tags, backlinks, timestamps |
| **Context builder** | Assembles prompt-ready bundles from ranked results |

**Retrieval layers** (mode-dependent):
- **Lexical search** - Keyword/token overlap (local mode)
- **Vector search** - Semantic retrieval via local embeddings (hybrid/advanced)
- **Hybrid search** - Combines lexical + vector
- **Reranking** - Blends similarity, recency, quality

**Mode activation:**
- `local`: filesystem + markdown + lexical
- `hybrid`: + vector retrieval
- `advanced`: + episodes + graph traversal

## Key Source Files

- `src/cli.js` - Main CLI entry point
- `src/memory-os.js` - Core orchestration
- `src/memory-registry.js` - Entry tracking
- `src/context-builder.js` - Prompt bundle assembly
- `src/retrieval/` - Lexical, vector, hybrid search modules
- `src/embeddings/` - Local embedding generation
- `src/vector-db/` - Vector storage backends (local, Chroma, LanceDB)
- `src/graph-memory.js` - Episode graph (advanced mode)

## Documentation

- `docs/architecture.md` - System design details
- `docs/runtime.md` - File structure and commands
- `docs/agent-protocol.md` - How agents interact with memory
- `memory/*.md` - Project-specific memory files
- `template/` - Copyable starter for new projects

---

## AI-Powered Development System

This project uses three AI tools configured globally (not copied here):

| Tool | Location | How to Use |
|------|----------|------------|
| **ruflo agents** | MCP server (global) + plugins | Swarm orchestrator for complex features |
| **ui-ux-pro-max** | `~/.claude/skills/` | Design pattern search for styles/colors/fonts |
| **ai-engineering-hub** | `E:/PROJECTS/ai-engineering-hub/` | RAG + memory scripts on demand |

See `docs/system.md` for the full reference guide.

### Quick Commands

```bash
# BOOT the full system (run this first in every session)
::REVUP::IGNITE

# Design search (returns styles, colors, fonts)
bash E:/PROJECTS/ai-toolkit/scripts/search-design.sh "<query>" --stack react --domain style

# Ruflo agents (MCP-connected, auto-available)
npx ruflo@latest agent list

# Start RAG memory server (background, optional)
cd E:/PROJECTS/ai-engineering-hub/agent-with-mcp-memory/ && uv run server.py &

# Web scraping for data
cd E:/PROJECTS/ai-engineering-hub/Website-to-API-with-FireCrawl/ && python app.py
```

### Feature Pipeline

When building new features, follow this pipeline:

1. **PLAN** — ruflo-architect designs the feature
2. **DESIGN** — ui-ux-pro-max provides styles/colors/fonts
3. **BUILD** — ruflo-swarm (coder + tester + reviewer) implements
4. **MEMORY** — Store patterns in Memory OS for future reuse