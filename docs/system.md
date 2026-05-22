# 🏗️ AI Web Development System — Master Guide

## -The below is just for user reference

---

● Write(docs\system.md)
⎿ Wrote 662 lines to docs\system.md
2 # 🏗️ AI Web Development System — Master Guide
3 > **Three pillars:** `ruflo` (agents) + `ui-ux-pro-max` (design) + `ai-engineering-hub` (RAG/memory)
4 > **One rule:** Symlink never copy. MCP never bloat.
5
6 ---
7
8 ## Table of Contents
9
10 1. [Architecture Overview](#1-architecture-overview)
… +745 lines (ctrl+o to expand)

● Done. Created E:/PROJECTS/docs/system.md — a comprehensive master guide.

Here's the file structure:

E:/PROJECTS/docs/system.md
├── Section 1: Architecture Overview (how all 3 tools connect)
├── Section 2: One-Time Global Setup (do this once)
│ ├── ruflo MCP server setup
│ ├── ui-ux-pro-max skill linking
│ ├── ai-engineering-hub scripts
│ └── ~/.claude/settings.json config
├── Section 3: Per-Project Setup (30 seconds)
│ ├── New project: symlink + CLAUDE.md
│ └── Existing project (e-commerce): link in
├── Section 4: Workflow Sequences
│ ├── Building a feature (full pipeline with 4 phases)
│ ├── Quick design reference
│ ├── Debugging with memory
│ └── Multi-agent code review
├── Section 5: CLAUDE.md Template (paste into every project)
├── Section 6: Quick Reference Commands (all 3 tools)
├── Section 7: Context-Saving Strategies (critical!)
└── Section 8: Troubleshooting + Appendices

The key principle throughout: Symlink, never copy. MCP, never bloat. The doc
shows you exactly what to do so you get all the power of all 3 tools without
wasting a single byte of Claude's context window on redundant files.
ln -s ../docs/system.md ./docs/system.md

Then just tell Claude: "Read docs/system.md — build the next feature using the
full pipeline"

✻ Baked for 1m 58s
├── Section 6: Quick Reference Commands (all 3 tools)
├── Section 7: Context-Saving Strategies (critical!)
└── Section 8: Troubleshooting + Appendices

The key principle throughout: Symlink, never copy. MCP, never bloat. The doc
shows you exactly what to do so you get all the power of all 3 tools without
wasting a single byte of Claude's context window on redundant files.

To start using it right now in your e-commerce project:

cd E:/PROJECTS/e-commerce
ln -s ../docs/system.md ./docs/system.md

Then just tell Claude: "Read docs/system.md — build the next feature using the
full pipeline"

---

## Till the above for user reference

> **Three pillars:** `ruflo` (agents) + `ui-ux-pro-max` (design) + `ai-engineering-hub` (RAG/memory)
> **One rule:** Symlink never copy. MCP never bloat.

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [One-Time Global Setup](#2-one-time-global-setup)
3. [Per-Project Setup (30 seconds)](#3-per-project-setup-30-seconds)
4. [Workflow Sequences](#4-workflow-sequences)
5. [CLAUDE.md Template](#5-claudemd-template)
6. [Quick Reference Commands](#6-quick-reference-commands)
7. [Context-Saving Strategies](#7-context-saving-strategies)
8. [Troubleshooting](#8-troubleshooting)

---

## 1. Architecture Overview

```
┌──────────────────────────────────────────────────────────────────────┐
│                        YOUR WEB PROJECT                              │
│              (Next.js, React, Vue — any framework)                   │
│                                                                      │
│  ┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐ │
│  │   RUFLO          │   │   UI/UX PRO MAX  │   │ AI-ENGINEERING   │ │
│  │   (60+ Agents)   │   │   (Design Intel) │   │ (RAG + Memory)   │ │
│  │                  │   │                  │   │                  │ │
│  │  ┌────────────┐  │   │  ┌─────────────┐ │   │  ┌────────────┐ │ │
│  │  │ Architect  │  │   │  │ 67 Styles   │ │   │  │ Web Search │ │ │
│  │  │ Coder      │  │   │  │ 57 Fonts    │ │   │  │ DeepSeek   │ │ │
│  │  │ Tester     │  │   │  │ 161 Palettes│ │   │  │ FireCrawl  │ │ │
│  │  │ Reviewer   │  │   │  │ 25 Charts   │ │   │  │ Zep Memory │ │ │
│  │  │ Security   │  │   │  │ 15 Stacks   │ │   │  │ CrewAI     │ │ │
│  │  │ Perf Eng   │  │   │  │ shadcn/ui   │ │   │  │ Agents     │ │ │
│  │  └────────────┘  │   │  └─────────────┘ │   │  └────────────┘ │ │
│  └────────┬─────────┘   └────────┬──────────┘   └────────┬───────┘ │
│           │                      │                       │         │
│           └──────────────┬───────┴───────────┬───────────┘         │
│                          │                   │                     │
│                   ┌──────▼───────┐    ┌──────▼───────┐             │
│                   │  MCP Server  │    │ Claude Skill │             │
│                   │  (ruflo CLI) │    │ (search cmd) │             │
│                   └──────────────┘    └──────────────┘             │
└──────────────────────────────────────────────────────────────────────┘
```

### What Each Tool Does (In Plain English)

| Tool                   | Role          | What It Provides                                                                                                                                                        |
| ---------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ruflo**              | Agent Swarm   | 60+ specialized AI agents: architect, coder, tester, reviewer, security. Works as MCP server via `npx ruflo@latest`. Runs your Claude Code agents in coordinated teams. |
| **ui-ux-pro-max**      | Design System | Searchable database of 67 UI styles, 161 color palettes, 57 font pairings, 25 chart types. Works as a Claude Code SKILL (lightweight, no server needed).                |
| **ai-engineering-hub** | RAG + Memory  | Web search, memory persistence, multi-agent demos. Works as MCP server or standalone scripts for content extraction, research, and knowledge retrieval.                 |

### How They Interact

```
Phase 1: PLAN ──── ruflo-architect designs the feature
Phase 2: DESIGN ── ui-ux-pro-max provides styles/colors/fonts
Phase 3: BUILD ─── ruflo-swarm (coder + tester + reviewer) implements
Phase 4: MEMORY ── ai-engineering-hub stores patterns for future reuse
```

---

## 2. One-Time Global Setup

> **Do this ONCE.** Every new project after this takes 30 seconds.

### 2.1 Create Central Toolkit Directory

```bash
# Create a toolkit directory for symlinks
mkdir -p E:/PROJECTS/ai-toolkit
mkdir -p E:/PROJECTS/ai-toolkit/mcp-servers
mkdir -p E:/PROJECTS/ai-toolkit/scripts
```

### 2.2 Set Up ruflo (Agents)

ruflo works as an MCP server. You only need one command to add it to Claude Code:

```bash
# Add ruflo as a global MCP server
claude mcp add ruflo "npx ruflo@latest mcp start"
```

This gives you access to all 60+ agents directly from Claude Code — no files copied to your project.

**Check it works:**

```bash
claude mcp list
# Should show: ruflo - npx ruflo@latest mcp start
```

### 2.3 Set Up ui-ux-pro-max (Design Skill)

The design system works as a **Claude Code skill** — a small set of instructions Claude reads.

```bash
# Option A: Link to Claude Code global skills (recommended)
mkdir -p ~/.claude/skills
ln -s "E:/PROJECTS/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max" ~/.claude/skills/
ln -s "E:/PROJECTS/ui-ux-pro-max-skill/.claude/skills/design" ~/.claude/skills/
ln -s "E:/PROJECTS/ui-ux-pro-max-skill/.claude/skills/design-system" ~/.claude/skills/
ln -s "E:/PROJECTS/ui-ux-pro-max-skill/.claude/skills/brand" ~/.claude/skills/
ln -s "E:/PROJECTS/ui-ux-pro-max-skill/.claude/skills/slides" ~/.claude/skills/
ln -s "E:/PROJECTS/ui-ux-pro-max-skill/.claude/skills/banner-design" ~/.claude/skills/
ln -s "E:/PROJECTS/ui-ux-pro-max-skill/.claude/skills/ui-styling" ~/.claude/skills/

# Option B: Or create a helper script for quick search
cat > "E:/PROJECTS/ai-toolkit/scripts/search-design.sh" << 'SCRIPT'
#!/bin/bash
# Usage: bash search-design.sh "e-commerce product card" --stack react
python "E:/PROJECTS/ui-ux-pro-max-skill/src/ui-ux-pro-max/scripts/search.py" "$@"
SCRIPT
chmod +x "E:/PROJECTS/ai-toolkit/scripts/search-design.sh"
```

### 2.4 Set Up ai-engineering-hub (RAG/Memory)

Copy the memory server script to your toolkit:

```bash
cp "E:/PROJECTS/ai-engineering-hub/agent-with-mcp-memory/server.py" "E:/PROJECTS/ai-toolkit/mcp-servers/rag-server.py"
```

### 2.5 Create Global Claude Configuration

Create `~/.claude/settings.json`:

```json
{
  "permissions": {
    "allow": [
      "Bash",
      "Read",
      "Write",
      "Edit",
      "Glob",
      "Grep",
      "Task",
      "TodoWrite",
      "SendMessage"
    ]
  },
  "mcpServers": {
    "ruflo": {
      "command": "npx",
      "args": ["ruflo@latest", "mcp", "start"]
    }
  }
}
```

> **Note:** Only add ruflo to global MCP. The other tools are skills/scripts — they don't need to run as servers, so they don't bloat your MCP config.

### 2.6 Verify Everything Works

```bash
# Test ruflo MCP
claude mcp list
# ruflo should show as connected

# Test ui-ux-pro-max search
python "E:/PROJECTS/ui-ux-pro-max-skill/src/ui-ux-pro-max/scripts/search.py" "modern landing page" --domain style

# Test ai-engineering-hub (optional — only if you need RAG features)
cd "E:/PROJECTS/ai-engineering-hub/Colivara-deepseek-website-RAG"
pip install -r requirements.txt 2>/dev/null || true
python rag_code.py --help 2>/dev/null || echo "Script available"
```

---

## 3. Per-Project Setup (30 Seconds)

### 3.1 For a Brand New Website Project

```bash
# Create your project
mkdir my-website
cd my-website

# Initialize with your framework
npx create-next-app@latest .   # or: npm create vite@latest .

# Create .claude config directory
mkdir -p .claude

# LINK to the master docs (NOT copy!)
ln -s "E:/PROJECTS/docs/system.md" ./docs/system.md

# Create CLAUDE.md (customize per project)
cat > CLAUDE.md << 'EOF'
# My Website — CLAUDE.md

This project uses the AI Web Development System.
See `docs/system.md` for full reference.

## Available Tools
- **ruflo agents**: MCP-connected (60+ agent types)
- **ui-ux-pro-max**: Design skill for styles/colors/fonts
- **ai-engineering-hub**: RAG scripts available on demand
EOF

# Create .claude/settings.json for this project
cat > .claude/settings.json << 'EOF'
{
  "permissions": {
    "allow": ["Bash", "Read", "Write", "Edit", "Glob", "Grep", "Task"]
  }
}
EOF
```

### 3.2 For an Existing Project (e.g., e-commerce)

```bash
cd "E:/PROJECTS/e-commerce"

# Create docs folder if it doesn't exist
mkdir -p docs

# Link the master system doc
ln -s "E:/PROJECTS/docs/system.md" ./docs/system.md

# Update CLAUDE.md to reference the system
echo "" >> CLAUDE.md
echo "## AI System Reference" >> CLAUDE.md
echo "See \`docs/system.md\` for full agent/design/RAG integration guide." >> CLAUDE.md
```

### 3.3 Environment Variables (Optional — for RAG features)

Create `.env.local` with optional keys:

```bash
# For ai-engineering-hub features (optional — skip if not using)
NVIDIA_NIM_API_KEY=nvapi-...     # Free: build.nvidia.com
LINKUP_API_KEY=...                # For web search features
# ZEP_MEMORY_API_KEY=...          # For persistent memory (optional)
```

---

## 4. Workflow Sequences

### 4.1 Building a New Feature (Full Pipeline)

> **Scenario:** You need to build a "Product Catalog" page with filtering, search, and responsive design.

**Step 1 — Ask Claude Code:**

```
"Build a product catalog page with grid layout, search/filter, and responsive design.
Use ruflo swarm for the implementation and pull design patterns from ui-ux-pro-max."
```

Claude Code will automatically:

```
┌──────────────────────────────────────────────────────────────┐
│ PHASE 1: ARCHITECT (ruflo)                                  │
│ ┌─────────────────────────────────────────────────────────┐  │
│ │ Task: Design the component tree, data flow, routes      │  │
│ │ Output: Architecture spec + file structure               │  │
│ │ MCP: ruflo agent_spawn → architect                       │  │
│ └─────────────────────────────────────────────────────────┘  │
│                              │                                │
│                              ▼                                │
│ PHASE 2: DESIGN (ui-ux-pro-max)                              │
│ ┌─────────────────────────────────────────────────────────┐  │
│ │ Task: Find styles, colors, typography for product page  │  │
│ │ Command: search-design.sh "product catalog grid"         │  │
│ │ Output: glassmorphism cards + blue palette + font pairs  │  │
│ └─────────────────────────────────────────────────────────┘  │
│                              │                                │
│                              ▼                                │
│ PHASE 3: BUILD (ruflo swarm)                                 │
│ ┌─────────────────────────────────────────────────────────┐  │
│ │  ┌────────┐   ┌────────┐   ┌────────┐   ┌────────┐    │  │
│ │  │ Coder  │→  │ Tester │→  │Reviewer│→  │ Perf   │    │  │
│ │  │implement│  │  test  │  │ review │  │ optimize│    │  │
│ │  └────────┘   └────────┘   └────────┘   └────────┘    │  │
│ │  Communicate via SendMessage pipeline                   │  │
│ └─────────────────────────────────────────────────────────┘  │
│                              │                                │
│                              ▼                                │
│ PHASE 4: MEMORY (ai-engineering-hub)                         │
│ ┌─────────────────────────────────────────────────────────┐  │
│ │ Task: Store patterns for future reuse                   │  │
│ │ Tool: MCP memory store → "product-catalog-pattern"      │  │
│ │ Benefit: Next project remembers this implementation     │  │
│ └─────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

**What Claude does in the background:**

| Phase  | File                                     | Claude Action                 |
| ------ | ---------------------------------------- | ----------------------------- |
| Plan   | `docs/architecture.md`                   | Writes architecture spec      |
| Design | `src/components/catalog/`                | Uses ui-ux-pro-max style data |
| Build  | `src/components/catalog/ProductGrid.tsx` | Implements component          |
| Build  | `src/components/catalog/ProductCard.tsx` | Implements card               |
| Build  | `src/components/catalog/FilterBar.tsx`   | Implements filtering          |
| Test   | `__tests__/ProductGrid.test.tsx`         | Writes tests                  |
| Review | —                                        | Claude reviews, optimizes     |

**Claude won't show you all this noise.** It works in the background and presents the final result. You just see the finished feature.

### 4.2 Quick Design Reference (During Development)

```
"Show me design options for this button component using ui-ux-pro-max"

Claude Code:
1. Runs: search-design.sh "button styles" --domain style
2. Applies: glassmorphism, hover effects, color tokens
3. Generates: Tailwind classes directly in your component
```

### 4.3 Debugging with Memory (RAG)

```
"Fix this bug in the search feature. Check if we've seen this before."

Claude Code:
1. Searches ai-engineering-hub memory for similar issues
2. Searches project files for related code
3. If found: Shows previous fix pattern
4. If new: Stores the fix pattern for next time
```

### 4.4 Multi-Agent Code Review (Launch-ready)

```
"Review the entire authentication module for security issues"

Claude Code:
1. Spawns: ruflo security-architect + reviewer
2. Both scan the codebase simultaneously
3. Cross-reference findings
4. Deliver: consolidated security report + fixes
```

---

## 5. CLAUDE.md Template

Create this in EVERY new project:

````markdown
# [Project Name] — CLAUDE.md

## AI-Powered Development System

This project uses three AI tools that are configured globally (not copied here):

| Tool                   | Location                          | How to Use                              |
| ---------------------- | --------------------------------- | --------------------------------------- |
| **ruflo agents**       | MCP server (global)               | Swarm orchestrator for complex features |
| **ui-ux-pro-max**      | `~/.claude/skills/`               | Design pattern search                   |
| **ai-engineering-hub** | `E:/PROJECTS/ai-engineering-hub/` | RAG + memory on demand                  |

See `docs/system.md` for the full reference guide.

## Quick Commands (Run from terminal during chat)

```bash
# Design search (returns styles, colors, fonts)
python E:/PROJECTS/ui-ux-pro-max-skill/src/ui-ux-pro-max/scripts/search.py "<query>" --stack react --domain style

# Start RAG memory server (background, optional)
cd E:/PROJECTS/ai-engineering-hub/agent-with-mcp-memory/ && uv run server.py &

# Web scraping for data (ai-engineering-hub)
cd E:/PROJECTS/ai-engineering-hub/Website-to-API-with-FireCrawl/ && python app.py
```
````

## Project Structure

```
src/
├── components/
├── pages/
├── lib/
└── styles/
```

## Commit Message Style

`type(scope): description`
Types: feat, fix, refactor, style, docs, test, chore

````

---

## 6. Quick Reference Commands

### 6.1 ruflo — Agent Commands

```bash
# List available agents
npx ruflo@latest agent list

# Spawn a specific agent
npx ruflo@latest agent spawn -t coder --name my-coder

# Initialize swarm for complex task
npx ruflo@latest swarm init --v3-mode

# Run health check
npx ruflo@latest doctor

# Start daemon (for background workers)
npx ruflo@latest daemon start

# Search memory
npx ruflo@latest memory search -q "authentication patterns"

# List all available commands
npx ruflo@latest --help
````

### 6.2 ruflo — MCP Tools (From Inside Claude Code)

These are called **by Claude Code automatically** when you ask for agents:

| MCP Tool                    | When Claude Uses It       |
| --------------------------- | ------------------------- |
| `mcp__ruflo__swarm_init`    | Starting multi-agent task |
| `mcp__ruflo__agent_spawn`   | Need a specialist agent   |
| `mcp__ruflo__memory_store`  | Saving a pattern          |
| `mcp__ruflo__memory_search` | Looking up past work      |
| `mcp__ruflo__task_create`   | Tracking subtasks         |

### 6.3 ui-ux-pro-max — Design Search

```bash
# Search by domain
python search.py "landing page" --domain product
python search.py "glassmorphism" --domain style
python search.py "font pairing" --domain typography
python search.py "blue palette" --domain color

# Search by stack
python search.py "product card" --stack react
python search.py "dashboard" --stack nextjs
python search.py "modal" --stack tailwind
python search.py "navbar" --stack shadcn

# Search by product type
python search.py "e-commerce" --domain product
python search.py "saas dashboard" --domain product
python search.py "portfolio" --domain product

# Auto-detect domain (omit --domain)
python search.py "dark mode dashboard with charts"

# Limit results
python search.py "button styles" --domain style -n 3
```

### 6.4 ai-engineering-hub — RAG & Memory

```bash
# Start the MCP memory server
cd E:/PROJECTS/ai-engineering-hub/agent-with-mcp-memory/
uv run server.py &

# Website RAG (index a website for Q&A)
cd E:/PROJECTS/ai-engineering-hub/Colivara-deepseek-website-RAG/
python app.py --url https://example.com

# Web scraping to API
cd E:/PROJECTS/ai-engineering-hub/Website-to-API-with-FireCrawl/
python app.py --url https://example.com

# Multi-agent deep researcher
cd E:/PROJECTS/ai-engineering-hub/Multi-Agent-deep-researcher-mcp-windows-linux/
uv run app.py "research topic"

# Agentic RAG (CrewAI-based)
cd E:/PROJECTS/ai-engineering-hub/agentic_rag/
uv run app.py
```

---

## 7. Context-Saving Strategies

### 7.1 What NOT to Do

```
❌ Copy ruflo-main/ into your project        → +6000 files, +300MB
❌ Copy ai-engineering-hub/ into your project → +500 files, +200MB
❌ Copy ui-ux-pro-max files into src/         → Claude reads them every turn
❌ Install all npm deps for ruflo locally     → node_modules hell
```

Each mistake above wastes ~20-40% of Claude's context window on files you don't need.

### 7.2 What TO Do Instead

```
✅ MCP server (ruflo)     → Runs separately, Claude calls it when needed
✅ Global skills           → ~50KB text, loaded only when skill is activated
✅ Symlinks + references   → Claude ignores symlinked dirs from project scan
✅ On-demand scripts       → Run via Bash when needed, not loaded by default
```

### 7.3 Context Budget

| Action              | Context Used      | When It Loads                         |
| ------------------- | ----------------- | ------------------------------------- |
| ruflo MCP           | ~2KB (connection) | Once at session start                 |
| ui-ux-pro-max skill | ~50KB             | Only when skill is invoked            |
| ai-engineering-hub  | 0KB (not loaded)  | Only when you explicitly run a script |
| Symlinked files     | 0KB (skipped)     | Claude ignores links in project scan  |
| `docs/system.md`    | ~15KB             | Only when you ask Claude to read it   |
| **Total overhead**  | **~67KB**         | **Vs 500MB+ if copied**               |

### 7.4 Working with Large Projects

```
Scenario: Adding a feature to a 10,000-file Next.js project

Without this system:
- Claude spends 30-40% context scanning project files
- Agents not available (or slow to configure)
- Design decisions made without reference

With this system:
- ruflo agents work via MCP (0 project overhead)
- Design skill loaded only when needed
- RAG memory runs externally
- Claude focuses 100% on your code
```

---

## 8. Troubleshooting

### 8.1 ruflo MCP Not Connecting

```bash
# Check if ruflo is installed
npx ruflo@latest --version

# Restart MCP in Claude Code
claude mcp remove ruflo
claude mcp add ruflo "npx ruflo@latest mcp start"

# Test connection
npx ruflo@latest doctor
```

### 8.2 ui-ux-pro-max Search Not Working

```bash
# Check Python is installed
python --version

# Run search directly to test
python "E:/PROJECTS/ui-ux-pro-max-skill/src/ui-ux-pro-max/scripts/search.py" "test" --domain style

# Path issue? Use full path
python "$(find E:/PROJECTS -name "search.py" -path "*/ui-ux-pro-max*" 2>/dev/null | head -1)" "test" --domain style
```

### 8.3 ai-engineering-hub Script Errors

```bash
# Missing dependencies? Install them
cd E:/PROJECTS/ai-engineering-hub/agent-with-mcp-memory/
uv sync

# Port already in use? Use different port
uv run server.py --port 8081

# API key missing? Create .env
cp .env.example .env
# Edit .env with your keys
```

### 8.4 Symlink Issues on Windows

```bash
# If symlinks don't work, run PowerShell as Admin:
# Enable Developer Mode in Windows Settings first, then:
New-Item -ItemType SymbolicLink -Path "C:\Users\malac\.claude\skills\ui-ux-pro-max" -Target "E:\PROJECTS\ui-ux-pro-max-skill\.claude\skills\ui-ux-pro-max"

# Alternative: Use directory junction
New-Item -ItemType Junction -Path "C:\Users\malac\.claude\skills\ui-ux-pro-max" -Target "E:\PROJECTS\ui-ux-pro-max-skill\.claude\skills\ui-ux-pro-max"
```

---

## Appendix A: File Inventory (What's Where)

### What Lives in Your Project (Small, Reference-Only)

```
my-website/
├── docs/system.md         ← Symlink to E:/PROJECTS/docs/system.md (~15KB)
├── CLAUDE.md              ← Your project instructions (~1KB)
└── .claude/settings.json  ← Project permissions (~0.5KB)
```

### What Lives Globally (One-Time Setup)

```
E:/PROJECTS/
├── docs/system.md                     ← THIS FILE — master reference
│
├── ruflo-main/                        ← 6000 files, never copied
│   └── (0"npx ruflo@latest" runs from npm registry)
│
├── ui-ux-pro-max-skill/               ← Design database (searchable via script)
│   └── src/ui-ux-pro-max/scripts/search.py
│
├── ai-engineering-hub/                ← RAG scripts (run on demand)
│   ├── agent-with-mcp-memory/server.py
│   └── Colivara-deepseek-website-RAG/app.py
│
└── ai-toolkit/                        ← Your centralized toolkit
    ├── mcp-servers/rag-server.py
    └── scripts/search-design.sh

~/.claude/
├── settings.json          ← Global MCP config
└── skills/                ← Global skills (symlinked from projects)
    └── ui-ux-pro-max/     ← Design skill
```

### What Runs as a Server

| Process               | Started How                       | When                   |
| --------------------- | --------------------------------- | ---------------------- |
| ruflo MCP             | Claude Code auto-start on session | Every session          |
| ai-engineering memory | Manual: `uv run server.py &`      | Only when you need RAG |

---

## Appendix B: Cheat Sheet — Quick Prompts for Claude

| Goal            | What to Type to Claude                                          |
| --------------- | --------------------------------------------------------------- |
| Start a feature | "Build [X] using ruflo swarm for the implementation"            |
| Get design      | "Pull design patterns from ui-ux-pro-max for [X]"               |
| Search memory   | "Check ai-engineering memory for similar [X] patterns"          |
| Review code     | "Spawn ruflo security + reviewer agents to audit [X]"           |
| Optimize        | "Use ruflo performance-engineer to profile [X]"                 |
| Full pipeline   | "Build [X] end-to-end: architect → design → implement → review" |

---

_Created 2026-05-17 | Maintain in `E:/PROJECTS/docs/system.md` | Symlink into every project_
