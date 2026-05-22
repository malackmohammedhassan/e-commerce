# Capacity

Memory OS is designed to scale by mode.

## Local mode

- best for small projects and fast startup
- excellent for a few dozen to a few hundred entries

## Hybrid mode

- best for growing project corpora
- excellent for hundreds to low thousands of entries

## Advanced mode

- best when episodes and retrieval depth matter more
- still local-first, but can later connect to external vector or graph backends

## Real limits

- file count and disk space
- model context window
- retrieval discipline
- chunk quality and tags
