# Memory OS Version Tracking

## Current Version: 2.1.0

### Version History

**v2.1.0** (May 20, 2026) - Enhanced Edition
- RAG search with BM25 algorithm (rag-recall command)
- Session management (start, end, history, auto-save)
- Large context handler (32K tokens, optimized-context)
- Auto-recall for < 24h sessions
- Boot system integration with /revup

**v2.0.0** (Earlier) - Previous Edition
- Core memory-os functionality
- Basic commands (remember, recall, context, state)
- Memory registry and graph support

## Features by Version

### v2.1.0
- ✅ rag-recall (smart BM25 search)
- ✅ optimized-context (large context, 32K tokens)
- ✅ session start/end/history/auto-save
- ✅ Auto-recall mechanism
- ✅ Feature verification
- ✅ Boot system integration

### v2.0.0
- ✅ remember (store memories)
- ✅ recall (retrieve memories)
- ✅ context (build context)
- ✅ state (show project state)
- ✅ episodes (track sessions)
- ✅ graph (knowledge graph)
- ✅ status (system status)

## Update Safety

Each project stores its version in: `.memory-os/VERSION.json`

Update script checks:
1. Current project version
2. Master version
3. Only updates if versions differ
4. Backs up before updating
5. Verifies no memory loss
6. Reports version change

---
