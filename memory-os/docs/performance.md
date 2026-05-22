# Performance

Memory OS is designed to start simple and upgrade cleanly.

## Strengths

- single source of truth for memory and protocol
- local-only startup
- vector retrieval available without changing workflow
- episode tracking for project continuity

## Tradeoffs

- local deterministic embeddings are lighter than hosted models
- a large project will eventually benefit from a real vector DB
- graph relationships are represented through episodes and links first
