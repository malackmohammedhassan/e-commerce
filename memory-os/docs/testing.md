# Testing

Use the harness to validate the unified memory OS before integrating it into a real project.

## What the harness checks

- initialization and config
- durable memory writes
- markdown ingestion
- lexical recall
- vector recall
- hybrid recall
- episode registry behavior
- context bundle generation

## Commands

```bash
node ./harness/run.js
node --test ./tests
```
