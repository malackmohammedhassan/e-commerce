# Memory OS Implementation Guide

This document provides complete steps to implement Memory OS in any project.

## Prerequisites

- Node.js >= 18
- npm or yarn

## Step 1: Copy Memory OS

Copy the `memory-os/` folder into your project root:

```
your-project/
├── memory-os/          ← Copy this folder
├── src/
├── package.json
└── ...
```

## Step 2: Initialize Memory OS

Run the initialization command from your project root:

```bash
cd memory-os
node ./src/cli.js init --mode advanced
```

### Mode Options

| Mode | Description | Use Case |
|------|-------------|----------|
| `local` | Filesystem + markdown + lexical search | Simple projects |
| `hybrid` | + Vector semantic retrieval | Most projects |
| `advanced` | + Episodes + Graph traversal | Complex projects |

## Step 3: Verify Installation

```bash
node ./src/cli.js status
```

Expected output:
```json
{
  "mode": "advanced",
  "entryCount": 0,
  "episodeCount": 0,
  "graphNodeCount": 0,
  "graphEdgeCount": 0
}
```

## Step 4: Add Memory System Commands (Optional)

Add npm scripts to `package.json` for easier access:

```json
{
  "scripts": {
    "memory:init": "cd memory-os && node ./src/cli.js init --mode advanced",
    "memory:status": "cd memory-os && node ./src/cli.js status",
    "memory:remember": "cd memory-os && node ./src/cli.js remember",
    "memory:context": "cd memory-os && node ./src/cli.js context",
    "memory:recall": "cd memory-os && node ./src/cli.js recall",
    "memory:episodes": "cd memory-os && node ./src/cli.js episodes",
    "memory:graph": "cd memory-os && node ./src/cli.js graph"
  }
}
```

## Step 5: Remember Key Information

Store important project facts:

```bash
# Remember project location
node ./src/cli.js remember "Project root is at /path/to/project"

# Remember team conventions
node ./src/cli.js remember "Code style: use ES modules, 2-space indent"

# Remember architecture decisions
node ./src/cli.js remember "Auth middleware: use JWT with 1hr expiry"
```

## Common Commands Reference

### Initialization
```bash
node ./src/cli.js init --mode hybrid
```

### Storing Memories
```bash
node ./src/cli.js remember "Your memory text here"
```

### Retrieving Memories
```bash
# Simple recall
node ./src/cli.js recall "architecture decisions"

# Full context with graph
node ./src/cli.js context "project setup"
```

### Episode Tracking (Advanced Mode)
```bash
# List episodes
node ./src/cli.js episodes list

# Add an episode
node ./src/cli.js episodes add "Completed user auth" --text "Implemented JWT-based authentication"
```

### Graph Operations (Advanced Mode)
```bash
# Check graph status
node ./src/cli.js graph status

# Find neighbors
node ./src/cli.js graph neighbors memory-id-123

# Find paths
node ./src/cli.js graph path memory-id-123 memory-id-456
```

### System Management
```bash
# View status
node ./src/cli.js status

# Change mode
node ./src/cli.js mode hybrid

# Uninstall
node ./src/cli.js uninstall plan delete
```

## Memory OS File Structure

After initialization, the following files are created:

```
memory-os/
├── .memory-os/
│   ├── config.json          # System configuration
│   ├── registry.json        # Memory entries index
│   ├── index.json           # Search index
│   ├── entries/             # Individual memory entries
│   ├── episodes/            # Episode records
│   └── cache/               # Embedding cache
├── memory/                  # Human-authored markdown docs
│   ├── architecture.md
│   ├── runtime.md
│   └── ...
├── src/                     # Source code
└── tests/                   # Test suite
```

## Integration with Claude Code

Add to your `CLAUDE.md`:

```markdown
## Memory OS

This project uses Memory OS for project continuity.

Commands:
- `node memory-os/src/cli.js remember "text"` - Store a memory
- `node memory-os/src/cli.js context "query"` - Get context
- `node memory-os/src/cli.js status` - Check system
```

## Programmatic Usage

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

## Uninstalling

To remove Memory OS from a project:

```bash
node ./src/cli.js uninstall plan delete
```

This will show what will be deleted before proceeding.

## Troubleshooting

### "Memory OS already initialized"
The system is already initialized. To reinitialize, first uninstall:
```bash
node ./src/cli.js uninstall delete
```

### Empty context results
Ensure memories exist before querying:
```bash
node ./src/cli.js remember "First memory"
node ./src/cli.js context "First memory"
```

### Mode not supported error
Check Node.js version (requires >= 18):
```bash
node --version
```