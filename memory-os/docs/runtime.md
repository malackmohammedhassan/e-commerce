# Runtime

The runtime is local-only and file-backed.

## Files

- `.memory-os/config.json`
- `.memory-os/registry.json`
- `.memory-os/index.json`
- `.memory-os/entries/*.json`
- `.memory-os/episodes/*.json`
- `.memory-os/cache/*.json`

## Commands

- `init`
- `remember`
- `ingest`
- `recall`
- `context`
- `summarize`
- `episodes`
- `status`
- `mode`

## Expected behavior

- `remember` stores durable facts or decisions
- `ingest` chunks markdown into registry entries
- `recall` uses the active retrieval mode
- `context` builds a prompt-ready bundle
- `summarize` condenses the latest entries
- `episodes` tracks linked project events or milestones
