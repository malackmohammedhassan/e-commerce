# Architecture

Memory OS uses one unified memory model with layered capabilities.

## Core layers

### Filesystem memory

The filesystem is the durable source of truth. Memory entries, registry data, config, and episodes live on disk.

### Markdown memory

Human-authored markdown files store architecture, runtime, roadmap, and episode rules.

### Memory registry

The registry tracks stored entries, episodes, tags, backlinks, and updated timestamps.

### Context builder

The context builder assembles prompt-ready bundles from ranked memory results and recent episodes.

## Retrieval layers

### Lexical search

Fast keyword and token overlap retrieval for local-only mode.

### Vector search

Semantic retrieval via local embedding vectors.

### Reranking

Blends similarity, recency, quality, and optional episode relevance.

### Hybrid search

Combines lexical and vector retrieval under one query path.

## Embedding layers

### Local embeddings

Deterministic local embeddings provide offline semantic recall.

### Embedding cache

Repeated text is cached so the system can stay fast.

## Vector backend layer

The current implementation keeps vectors local and file-backed. The architecture can later swap in Chroma or LanceDB without changing the CLI or agent protocol.

## Agent layer

Agents only interact with the protocol and CLI, not the storage internals.

## Data flow

1. A note is remembered or a markdown file is ingested.
2. The content is normalized and chunked.
3. The registry records the entry.
4. The entry may be embedded depending on mode.
5. Retrieval ranks the entry with the active search strategy.
6. The context builder returns a compact bundle.
