import { FileSystemMemory } from './filesystem-memory.js';
import { MemoryRegistry } from './memory-registry.js';
import { ingestMarkdownFile } from './markdown-memory.js';
import { buildContextBundle, formatProjectState } from './context-builder.js';
import { lexicalSearch } from './retrieval/lexical-search.js';
import { vectorSearch } from './retrieval/vector-search.js';
import { hybridSearch } from './retrieval/hybrid-search.js';
import { ragSearch, enhancedSearch } from './retrieval/rag-search.js';
import { embedText } from './embeddings/local-embeddings.js';
import { EmbeddingCache } from './embeddings/embedding-cache.js';
import { getModeCapabilities } from './agents/orchestration.js';
import { GraphMemory } from './graph-memory.js';
import { MemoryUninstaller } from './uninstall.js';
import { SessionManager } from './session-manager.js';
import { LargeContextHandler } from './large-context-handler.js';

function summarizeText(text, limit = 240) {
  const normalized = String(text || '').replace(/\s+/g, ' ').trim();
  return normalized.length > limit ? `${normalized.slice(0, limit - 1)}…` : normalized;
}

function addEpisodeLinks(entry, episodes = []) {
  const tags = new Set(entry.tags || []);
  const related = episodes
    .filter((episode) => episode.tags?.some((tag) => tags.has(tag)) || episode.links?.includes(entry.id))
    .slice(0, 3)
    .map((episode) => episode.id);
  return [...new Set([...(entry.links || []), ...related])];
}

function normalizeStateText(value) {
  return String(value || '').trim();
}

function normalizeStateList(values = []) {
  if (!Array.isArray(values)) {
    return [];
  }

  return values.map((value) => String(value || '').trim()).filter(Boolean);
}

function mergeUniqueList(existing = [], additions = []) {
  const merged = normalizeStateList(existing);
  for (const item of normalizeStateList(additions)) {
    if (!merged.includes(item)) {
      merged.push(item);
    }
  }
  return merged;
}

function normalizeProjectState(projectState = {}) {
  return {
    ...projectState,
    current_focus: normalizeStateText(projectState.current_focus),
    last_completed: normalizeStateList(projectState.last_completed),
    next_tasks: normalizeStateList(projectState.next_tasks),
    important_decisions: normalizeStateList(projectState.important_decisions),
    last_session_summary: normalizeStateText(projectState.last_session_summary),
    updated_at: normalizeStateText(projectState.updated_at)
  };
}

function mergeProjectState(current = {}, updates = {}) {
  const next = {
    ...current
  };

  if (updates.current_focus !== undefined) {
    const currentFocus = normalizeStateText(updates.current_focus);
    if (currentFocus) {
      next.current_focus = currentFocus;
    }
  }

  if (updates.last_completed !== undefined) {
    next.last_completed = mergeUniqueList(current.last_completed, updates.last_completed);
  }

  if (updates.next_tasks !== undefined) {
    next.next_tasks = mergeUniqueList(current.next_tasks, updates.next_tasks);
  }

  if (updates.important_decisions !== undefined) {
    next.important_decisions = mergeUniqueList(current.important_decisions, updates.important_decisions);
  }

  if (updates.last_session_summary !== undefined) {
    const summary = normalizeStateText(updates.last_session_summary);
    if (summary) {
      next.last_session_summary = summary;
    }
  }

  next.updated_at = new Date().toISOString();
  return normalizeProjectState(next);
}

export class MemoryOS {
  constructor(options = {}) {
    this.rootDir = options.rootDir || process.cwd();
    this.store = new FileSystemMemory(this.rootDir);
    this.registry = new MemoryRegistry(this.store);
    this.cache = new EmbeddingCache(this.store.cacheDir);
    this.graph = new GraphMemory(this.store);
    this.uninstaller = new MemoryUninstaller(this.store, this.graph);
    this.sessionManager = new SessionManager(this.store.runtimeDir);
    this.contextHandler = new LargeContextHandler({
      maxContextSize: options.maxContextSize || 32000,
      chunkSize: options.chunkSize || 1000,
      summaryLength: options.summaryLength || 300
    });
    this.mode = options.mode || 'local';
    this.chunkSize = options.chunkSize || 1200;
    this.chunkOverlap = options.chunkOverlap || 150;
    this.maxResults = options.maxResults || 12;
    this.currentSessionId = options.sessionId || null;
  }

  async init(options = {}) {
    if (options.mode) {
      this.mode = options.mode;
    }
    const config = await this.store.getConfig();
    if (options.mode || !config.mode) {
      await this.store.setConfig({ mode: this.mode });
    } else {
      this.mode = config.mode;
    }
    await this.graph.init({ mode: this.mode });
    await this.syncGraph();
    return this;
  }

  async loadProjectState() {
    const projectState = await this.store.getProjectState();
    return normalizeProjectState(projectState);
  }

  async saveProjectState(projectState) {
    const nextState = normalizeProjectState(projectState);
    if (!nextState.updated_at) {
      nextState.updated_at = new Date().toISOString();
    }
    await this.store.setProjectState(nextState);
    return nextState;
  }

  async updateProjectState(updates = {}) {
    const current = await this.loadProjectState();
    const nextState = mergeProjectState(current, updates);
    return this.saveProjectState(nextState);
  }

  async loadConfig() {
    return this.store.getConfig();
  }

  async setMode(mode) {
    this.mode = mode;
    await this.store.setConfig({ mode });
    await this.graph.init({ mode });
    await this.syncGraph();
    return this.store.getConfig();
  }

  async syncGraph() {
    const snapshot = await this.registry.snapshot();
    return this.graph.syncFromSnapshot(snapshot, { mode: this.mode });
  }

  async remember(input) {
    await this.store.ensureReady();
    const createdAt = new Date().toISOString();
    const id = input.id || `memory-${createdAt}`;
    const text = String(input.text || '').trim();
    if (!text) {
      throw new Error('Cannot store an empty memory entry.');
    }

    const mode = input.mode || this.mode;
    const entry = {
      id,
      type: input.type || 'note',
      source: input.source || 'manual',
      text,
      summary: input.summary || summarizeText(text),
      tags: input.tags || [],
      links: input.links || [],
      quality: input.quality || 1,
      mode,
      createdAt,
      updatedAt: createdAt
    };

    const capabilities = getModeCapabilities(mode);
    const cacheKey = `vector:${id}`;
    if (capabilities.vector) {
      const cached = await this.cache.get(cacheKey);
      entry.vector = cached || embedText([entry.id, entry.type, entry.source, ...(entry.tags || []), entry.text].filter(Boolean).join(' '));
      await this.cache.set(cacheKey, entry.vector);
    }

    const saved = await this.registry.addEntry(entry);
    if (capabilities.episodes) {
      const episode = await this.ensureEpisodeLinks(saved);
      await this.graph.registerEntry(saved, episode ? [episode] : []);
      if (episode) {
        await this.graph.registerEpisode(episode, [saved]);
      }
    } else {
      await this.graph.registerEntry(saved);
    }
    return saved;
  }

  async ingestMarkdown(markdownPath, options = {}) {
    const chunks = await ingestMarkdownFile(this.rootDir, markdownPath, {
      chunkSize: options.chunkSize || this.chunkSize,
      chunkOverlap: options.chunkOverlap || this.chunkOverlap,
      source: options.source || markdownPath,
      type: options.type || 'markdown-chunk',
      tags: options.tags || []
    });

    const results = [];
    for (const [index, chunk] of chunks.entries()) {
      results.push(await this.remember({
        id: `${chunk.id}`,
        type: chunk.type,
        source: chunk.source,
        text: chunk.text,
        tags: chunk.tags,
        summary: summarizeText(chunk.text, 180),
        quality: options.quality || 1,
        mode: options.mode || this.mode,
        links: options.links || []
      }));
    }

    await this.syncGraph();
    return results;
  }

  async ensureEpisodeLinks(entry) {
    const episodes = await this.registry.listEpisodes();
    const relatedLinks = addEpisodeLinks(entry, episodes);
    if (!relatedLinks.length) {
      return null;
    }

    const episode = {
      id: `episode-${entry.id}`,
      title: `Episode: ${entry.id}`,
      summary: entry.summary || summarizeText(entry.text, 180),
      tags: entry.tags || [],
      links: relatedLinks,
      sourceEntry: entry.id
    };
    return this.registry.addEpisode(episode);
  }

  async addEpisode(input) {
    const savedEpisode = await this.registry.addEpisode({
      id: input.id || `episode-${Date.now()}`,
      title: input.title || input.id || 'Episode',
      summary: input.summary || summarizeText(input.text || '', 180),
      text: input.text || '',
      tags: input.tags || [],
      links: input.links || [],
      sourceEntry: input.sourceEntry || null
    });
    await this.graph.registerEpisode(savedEpisode);
    return savedEpisode;
  }

  async listEpisodes() {
    return this.registry.listEpisodes();
  }

  async summarize(limit = 5) {
    const entries = await this.registry.listEntries();
    return entries.slice(0, limit).map((entry) => ({
      id: entry.id,
      type: entry.type,
      summary: entry.summary || summarizeText(entry.text, 180),
      source: entry.source,
      tags: entry.tags || []
    }));
  }

  async recall(query, options = {}) {
    const snapshot = await this.registry.snapshot();
    const entries = snapshot.entries;
    const episodes = snapshot.episodes;
    const mode = options.mode || this.mode;
    const limit = options.limit || this.maxResults;
    const capabilities = getModeCapabilities(mode);

    let results;
    if (mode === 'hybrid' && capabilities.vector) {
      results = hybridSearch(entries, query, { limit });
    } else if (capabilities.vector) {
      results = vectorSearch(entries, query, { limit });
    } else {
      results = lexicalSearch(entries, query, { limit });
    }

    if (capabilities.episodes && episodes.length) {
      const episodeMap = new Map(episodes.map((episode) => [episode.id, episode]));
      results = results.map((entry) => {
        const relatedEpisodes = episodes.filter((episode) => episode.links?.includes(entry.id) || episode.sourceEntry === entry.id);
        const episodeScore = relatedEpisodes.length ? 0.05 * relatedEpisodes.length : 0;
        return {
          ...entry,
          episodeScore,
          episodes: relatedEpisodes.map((episode) => episodeMap.get(episode.id) || episode)
        };
      });
    }

    if (capabilities.graph) {
      const graphBoost = await this.graph.neighbors(results[0]?.id || query, 2).catch(() => null);
      if (graphBoost?.nodes?.length) {
        results = results.map((entry) => ({
          ...entry,
          graphDegree: graphBoost.nodes.filter((node) => node.id !== entry.id).length,
          graphContext: graphBoost
        }));
      }
    }

    return results.slice(0, limit);
  }

  async buildContext(query, options = {}) {
    const mode = options.mode || this.mode;
    const capabilities = getModeCapabilities(mode);
    const projectState = options.projectState || await this.loadProjectState();
    const results = await this.recall(query, { ...options, mode });
    const episodes = capabilities.episodes ? await this.registry.listEpisodes() : [];
    const graph = capabilities.graph ? await this.graph.neighbors(results[0]?.id || query, 2).catch(() => null) : null;
    return buildContextBundle({ query, results, episodes, graph, mode, limit: options.limit || this.maxResults, projectState });
  }

  async graphStatus() {
    return this.graph.stats();
  }

  async graphNeighbors(target, depth = 1) {
    return this.graph.neighbors(target, depth);
  }

  async graphPath(from, to, maxDepth = 6) {
    return this.graph.path(from, to, maxDepth);
  }

  async uninstall(action, options = {}) {
    return this.uninstaller.execute(action, options);
  }

  async status() {
    const snapshot = await this.registry.snapshot();
    const config = await this.store.getConfig();
    const graph = await this.graph.stats();
    return {
      rootDir: snapshot.rootDir,
      runtimeDir: snapshot.runtimeDir,
      mode: config.mode || this.mode,
      entryCount: snapshot.entryCount,
      episodeCount: snapshot.episodeCount,
      graphNodeCount: graph.nodeCount,
      graphEdgeCount: graph.edgeCount,
      backend: config.mode === 'local' ? 'lexical' : config.mode === 'hybrid' ? 'hybrid' : 'vector+episodes+graph',
      entries: snapshot.entries,
      episodes: snapshot.episodes,
      graph
    };
  }

  // ===== RAG Enhanced Retrieval =====
  
  async ragRecall(query, options = {}) {
    const snapshot = await this.registry.snapshot();
    const entries = snapshot.entries;
    const limit = options.limit || this.maxResults;
    
    // Use RAG search for better relevance ranking
    const results = enhancedSearch(entries, query, { limit: Math.max(limit * 1.5, 18) });
    
    // Add episode context if available
    const episodes = await this.registry.listEpisodes();
    if (episodes.length) {
      const episodeMap = new Map(episodes.map((episode) => [episode.id, episode]));
      return results
        .map((entry) => {
          const relatedEpisodes = episodes.filter((episode) => episode.links?.includes(entry.id) || episode.sourceEntry === entry.id);
          return {
            ...entry,
            episodes: relatedEpisodes.map((episode) => episodeMap.get(episode.id) || episode)
          };
        })
        .slice(0, limit);
    }
    
    return results.slice(0, limit);
  }

  async buildOptimizedContext(query, options = {}) {
    const limit = options.limit || this.maxResults;
    const projectState = options.projectState || await this.loadProjectState();
    
    // Use RAG for better retrieval with large context support
    const results = await this.ragRecall(query, { limit: Math.min(limit + 4, 20) });
    
    // Build optimized context with truncation
    const optimized = this.contextHandler.buildOptimizedContext(results, {
      maxContextTokens: options.maxContextTokens || 32000,
      includeMetadata: true,
      metadata: {
        query,
        mode: this.mode,
        timestamp: new Date().toISOString(),
        resultCount: results.length,
        projectState: projectState?.current_focus || 'unset'
      }
    });
    
    // Format with project state first
    const projectStateBlock = projectState ? formatProjectState(projectState) : '';
    const fullContext = projectStateBlock
      ? `${projectStateBlock}\n\n---\n\n${optimized.context}`
      : optimized.context;
    
    return {
      context: fullContext,
      results,
      utilization: optimized.utilization,
      usedTokens: optimized.usedTokens,
      maxTokens: optimized.maxTokens
    };
  }

  // ===== Session Auto-Save / Auto-Recall =====

  async startSession(options = {}) {
    // Start a new session with auto-recall of previous context
    const sessionId = options.sessionId || `session-${Date.now()}`;
    this.currentSessionId = sessionId;
    
    // Initialize session metadata
    const sessionMeta = await this.sessionManager.startSession(sessionId);
    
    // Auto-recall previous session context if requested
    let autoRecalledContext = null;
    if (options.autoRecall !== false) {
      autoRecalledContext = await this.sessionManager.autoRecallContext(sessionId);
    }
    
    return {
      sessionId,
      sessionMeta,
      autoRecalledContext
    };
  }

  async autoSaveSession(query, contextData) {
    // Automatically save context at session boundaries
    if (!this.currentSessionId) {
      return null;
    }
    
    try {
      const contextSize = contextData.context?.length || 0;
      await this.sessionManager.autoSaveContext(this.currentSessionId, {
        query,
        resultCount: (contextData.results || []).length,
        context: contextData.context,
        timestamp: new Date().toISOString()
      });

      // Record important entries
      if (contextData.results) {
        for (const result of contextData.results.slice(0, 5)) {
          await this.sessionManager.recordEntry(this.currentSessionId, result.id, {
            type: result.type,
            source: result.source
          });
        }
      }

      return {
        saved: true,
        contextSize,
        sessionId: this.currentSessionId
      };
    } catch (error) {
      console.error('Failed to auto-save session:', error.message);
      return { saved: false, error: error.message };
    }
  }

  async endSession(summary) {
    // Properly end session with summary
    if (!this.currentSessionId) {
      return null;
    }

    await this.sessionManager.endSession(this.currentSessionId, summary);
    const sessionId = this.currentSessionId;
    this.currentSessionId = null;

    return {
      sessionId,
      ended: true,
      timestamp: new Date().toISOString()
    };
  }

  async getSessionHistory(limit = 10) {
    return this.sessionManager.getSessionHistory(limit);
  }

  async cleanupOldSessions(keepCount = 30) {
    return this.sessionManager.cleanup(keepCount);
  }
}
