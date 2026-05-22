# Architecture

Memory OS uses one unified memory model with layered capabilities.

## Core layers

- filesystem memory
- markdown memory
- memory registry
- context builder

## Retrieval layers

- lexical search
- vector search
- reranking
- hybrid search

## Agent layer

Agents only interact with the protocol and CLI, not the storage internals.
