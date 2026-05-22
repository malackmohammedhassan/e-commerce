import { promises as fs } from 'node:fs';
import path from 'node:path';

function safeId(value) {
  return String(value).replace(/[^a-zA-Z0-9._:-]/g, '-');
}

function nowIso() {
  return new Date().toISOString();
}

function createEmptyGraph(mode = 'local') {
  const timestamp = nowIso();
  return {
    version: 1,
    createdAt: timestamp,
    updatedAt: timestamp,
    mode,
    nodes: [],
    edges: []
  };
}

function nodeKey(type, refId) {
  return `${type}:${safeId(refId)}`;
}

function edgeKey(from, to, type, label = '') {
  return `${from}->${to}:${safeId(type)}:${safeId(label)}`;
}

function upsertById(items, item, key = 'id') {
  const next = items.filter((existing) => existing[key] !== item[key]);
  next.push(item);
  return next;
}

function resolveNodeId(graph, value) {
  if (!value) {
    return null;
  }

  const exact = graph.nodes.find((node) => node.id === value);
  if (exact) {
    return exact.id;
  }

  const withRef = graph.nodes.find((node) => node.refId === value);
  if (withRef) {
    return withRef.id;
  }

  const normalized = safeId(value);
  const normalizedMatch = graph.nodes.find((node) => node.id === normalized || node.id.endsWith(`:${normalized}`));
  if (normalizedMatch) {
    return normalizedMatch.id;
  }

  return null;
}

function buildAdjacency(graph) {
  const adjacency = new Map();
  const edgeLookup = new Map();

  for (const node of graph.nodes) {
    adjacency.set(node.id, new Set());
  }

  for (const edge of graph.edges) {
    edgeLookup.set(edge.id, edge);
    if (!adjacency.has(edge.from)) {
      adjacency.set(edge.from, new Set());
    }
    if (!adjacency.has(edge.to)) {
      adjacency.set(edge.to, new Set());
    }
    adjacency.get(edge.from).add(edge.to);
    adjacency.get(edge.to).add(edge.from);
  }

  return { adjacency, edgeLookup };
}

export class GraphMemory {
  constructor(store) {
    this.store = store;
    this.graphPath = path.join(this.store.runtimeDir, 'graph.json');
  }

  async readGraph() {
    await this.store.ensureReady();
    try {
      return await this.store.readJSON(this.graphPath);
    } catch {
      return createEmptyGraph('local');
    }
  }

  async writeGraph(graph) {
    const nextGraph = {
      ...graph,
      updatedAt: nowIso(),
      nodes: graph.nodes || [],
      edges: graph.edges || []
    };
    await this.store.writeJSON(this.graphPath, nextGraph);
    return nextGraph;
  }

  async init(config = {}) {
    const graph = await this.readGraph();
    if (!graph.mode || config.mode) {
      graph.mode = config.mode || graph.mode || 'local';
    }
    if (!graph.nodes) {
      graph.nodes = [];
    }
    if (!graph.edges) {
      graph.edges = [];
    }
    await this.writeGraph(graph);
    return graph;
  }

  async clear(mode = 'local') {
    return this.writeGraph(createEmptyGraph(mode));
  }

  async upsertNode(node) {
    const graph = await this.readGraph();
    const existingIndex = graph.nodes.findIndex((item) => item.id === node.id || (node.refId && item.refId === node.refId && item.type === node.type));
    const nextNode = {
      ...node,
      updatedAt: nowIso()
    };
    if (existingIndex >= 0) {
      graph.nodes[existingIndex] = { ...graph.nodes[existingIndex], ...nextNode };
    } else {
      graph.nodes.push(nextNode);
    }
    return this.writeGraph(graph);
  }

  async upsertEdge(edge) {
    const graph = await this.readGraph();
    const normalized = {
      ...edge,
      id: edge.id || edgeKey(edge.from, edge.to, edge.type, edge.label),
      updatedAt: nowIso()
    };
    const existingIndex = graph.edges.findIndex((item) => item.id === normalized.id);
    if (existingIndex >= 0) {
      graph.edges[existingIndex] = { ...graph.edges[existingIndex], ...normalized };
    } else {
      graph.edges.push(normalized);
    }
    return this.writeGraph(graph);
  }

  async removeNode(nodeId) {
    const graph = await this.readGraph();
    const resolved = resolveNodeId(graph, nodeId) || nodeId;
    graph.nodes = graph.nodes.filter((node) => node.id !== resolved);
    graph.edges = graph.edges.filter((edge) => edge.from !== resolved && edge.to !== resolved);
    return this.writeGraph(graph);
  }

  async removeEdge(edgeId) {
    const graph = await this.readGraph();
    graph.edges = graph.edges.filter((edge) => edge.id !== edgeId);
    return this.writeGraph(graph);
  }

  createEntryNode(entry) {
    return {
      id: nodeKey('entry', entry.id),
      type: 'entry',
      refId: entry.id,
      label: entry.summary || entry.title || entry.id,
      source: entry.source || 'manual',
      mode: entry.mode || 'local',
      tags: entry.tags || [],
      weight: Number(entry.quality || 1),
      createdAt: entry.createdAt,
      updatedAt: entry.updatedAt,
      summary: entry.summary || '',
      metadata: {
        textLength: String(entry.text || '').length
      }
    };
  }

  createEpisodeNode(episode) {
    return {
      id: nodeKey('episode', episode.id),
      type: 'episode',
      refId: episode.id,
      label: episode.title || episode.id,
      tags: episode.tags || [],
      links: episode.links || [],
      sourceEntry: episode.sourceEntry || null,
      createdAt: episode.createdAt,
      updatedAt: episode.updatedAt,
      summary: episode.summary || '',
      metadata: {
        linkCount: (episode.links || []).length
      }
    };
  }

  async registerEntry(entry, relatedEpisodes = []) {
    let graph = await this.readGraph();
    const entryNode = this.createEntryNode(entry);
    graph.nodes = upsertById(graph.nodes, entryNode);

    for (const tag of entry.tags || []) {
      const tagNodeId = nodeKey('tag', tag);
      graph.nodes = upsertById(graph.nodes, {
        id: tagNodeId,
        type: 'tag',
        refId: tag,
        label: tag,
        createdAt: entry.createdAt,
        updatedAt: entry.updatedAt,
        metadata: { tag }
      });
      graph.edges = upsertById(graph.edges, {
        id: edgeKey(entryNode.id, tagNodeId, 'has-tag', tag),
        from: entryNode.id,
        to: tagNodeId,
        type: 'has-tag',
        label: tag,
        weight: 1,
        createdAt: entry.createdAt,
        updatedAt: entry.updatedAt,
        metadata: { tag }
      });
    }

    if (entry.source) {
      const sourceNodeId = nodeKey('source', entry.source);
      graph.nodes = upsertById(graph.nodes, {
        id: sourceNodeId,
        type: 'source',
        refId: entry.source,
        label: entry.source,
        createdAt: entry.createdAt,
        updatedAt: entry.updatedAt,
        metadata: { source: entry.source }
      });
      graph.edges = upsertById(graph.edges, {
        id: edgeKey(entryNode.id, sourceNodeId, 'from-source', entry.source),
        from: entryNode.id,
        to: sourceNodeId,
        type: 'from-source',
        label: entry.source,
        weight: 1,
        createdAt: entry.createdAt,
        updatedAt: entry.updatedAt,
        metadata: { source: entry.source }
      });
    }

    for (const link of entry.links || []) {
      const linkedNodeId = resolveNodeId(graph, link) || nodeKey('reference', link);
      if (!graph.nodes.some((node) => node.id === linkedNodeId)) {
        graph.nodes = upsertById(graph.nodes, {
          id: linkedNodeId,
          type: 'reference',
          refId: link,
          label: link,
          createdAt: entry.createdAt,
          updatedAt: entry.updatedAt,
          metadata: { reference: link }
        });
      }
      graph.edges = upsertById(graph.edges, {
        id: edgeKey(entryNode.id, linkedNodeId, 'references', link),
        from: entryNode.id,
        to: linkedNodeId,
        type: 'references',
        label: link,
        weight: 1,
        createdAt: entry.createdAt,
        updatedAt: entry.updatedAt,
        metadata: { reference: link }
      });
    }

    for (const episode of relatedEpisodes) {
      const episodeNodeId = nodeKey('episode', episode.id);
      graph.nodes = upsertById(graph.nodes, this.createEpisodeNode(episode));
      graph.edges = upsertById(graph.edges, {
        id: edgeKey(entryNode.id, episodeNodeId, 'episode-link', episode.id),
        from: entryNode.id,
        to: episodeNodeId,
        type: 'episode-link',
        label: episode.id,
        weight: 1,
        createdAt: entry.createdAt,
        updatedAt: entry.updatedAt,
        metadata: { episode: episode.id }
      });
    }

    return this.writeGraph(graph);
  }

  async registerEpisode(episode, relatedEntries = []) {
    let graph = await this.readGraph();
    const episodeNode = this.createEpisodeNode(episode);
    graph.nodes = upsertById(graph.nodes, episodeNode);

    for (const tag of episode.tags || []) {
      const tagNodeId = nodeKey('tag', tag);
      graph.nodes = upsertById(graph.nodes, {
        id: tagNodeId,
        type: 'tag',
        refId: tag,
        label: tag,
        createdAt: episode.createdAt,
        updatedAt: episode.updatedAt,
        metadata: { tag }
      });
      graph.edges = upsertById(graph.edges, {
        id: edgeKey(episodeNode.id, tagNodeId, 'has-tag', tag),
        from: episodeNode.id,
        to: tagNodeId,
        type: 'has-tag',
        label: tag,
        weight: 1,
        createdAt: episode.createdAt,
        updatedAt: episode.updatedAt,
        metadata: { tag }
      });
    }

    if (episode.sourceEntry) {
      const sourceNodeId = resolveNodeId(graph, episode.sourceEntry) || nodeKey('entry', episode.sourceEntry);
      graph.edges = upsertById(graph.edges, {
        id: edgeKey(episodeNode.id, sourceNodeId, 'source-entry', episode.sourceEntry),
        from: episodeNode.id,
        to: sourceNodeId,
        type: 'source-entry',
        label: episode.sourceEntry,
        weight: 1,
        createdAt: episode.createdAt,
        updatedAt: episode.updatedAt,
        metadata: { sourceEntry: episode.sourceEntry }
      });
    }

    for (const link of episode.links || []) {
      const linkedNodeId = resolveNodeId(graph, link) || nodeKey('reference', link);
      if (!graph.nodes.some((node) => node.id === linkedNodeId)) {
        graph.nodes = upsertById(graph.nodes, {
          id: linkedNodeId,
          type: 'reference',
          refId: link,
          label: link,
          createdAt: episode.createdAt,
          updatedAt: episode.updatedAt,
          metadata: { reference: link }
        });
      }
      graph.edges = upsertById(graph.edges, {
        id: edgeKey(episodeNode.id, linkedNodeId, 'references', link),
        from: episodeNode.id,
        to: linkedNodeId,
        type: 'references',
        label: link,
        weight: 1,
        createdAt: episode.createdAt,
        updatedAt: episode.updatedAt,
        metadata: { reference: link }
      });
    }

    for (const entry of relatedEntries) {
      const entryNodeId = nodeKey('entry', entry.id);
      graph.nodes = upsertById(graph.nodes, this.createEntryNode(entry));
      graph.edges = upsertById(graph.edges, {
        id: edgeKey(episodeNode.id, entryNodeId, 'episode-link', entry.id),
        from: episodeNode.id,
        to: entryNodeId,
        type: 'episode-link',
        label: entry.id,
        weight: 1,
        createdAt: episode.createdAt,
        updatedAt: episode.updatedAt,
        metadata: { entry: entry.id }
      });
    }

    return this.writeGraph(graph);
  }

  async syncFromSnapshot(snapshot, config = {}) {
    let graph = createEmptyGraph(config.mode || snapshot.config?.mode || 'local');
    await this.writeGraph(graph);

    for (const entry of snapshot.entries || []) {
      graph = await this.registerEntry(entry, snapshot.episodes || []);
    }

    for (const episode of snapshot.episodes || []) {
      graph = await this.registerEpisode(episode, snapshot.entries || []);
    }

    return graph;
  }

  async neighbors(target, depth = 1) {
    const graph = await this.readGraph();
    const seedId = resolveNodeId(graph, target) || target;
    const { adjacency, edgeLookup } = buildAdjacency(graph);
    const visited = new Map([[seedId, 0]]);
    const queue = [{ id: seedId, distance: 0 }];
    const traversedEdges = new Map();

    while (queue.length) {
      const current = queue.shift();
      if (current.distance >= depth) {
        continue;
      }

      for (const neighborId of adjacency.get(current.id) || []) {
        const nextDistance = current.distance + 1;
        if (!visited.has(neighborId) || visited.get(neighborId) > nextDistance) {
          visited.set(neighborId, nextDistance);
          queue.push({ id: neighborId, distance: nextDistance });
        }

        const edge = graph.edges.find((item) => (item.from === current.id && item.to === neighborId) || (item.from === neighborId && item.to === current.id));
        if (edge) {
          traversedEdges.set(edge.id, edge);
        }
      }
    }

    const nodes = graph.nodes
      .filter((node) => visited.has(node.id))
      .map((node) => ({ ...node, distance: visited.get(node.id) }))
      .sort((left, right) => left.distance - right.distance);

    const edges = Array.from(traversedEdges.values());

    return {
      seedId,
      depth,
      nodeCount: nodes.length,
      edgeCount: edges.length,
      nodes,
      edges
    };
  }

  async path(from, to, maxDepth = 6) {
    const graph = await this.readGraph();
    const fromId = resolveNodeId(graph, from) || from;
    const toId = resolveNodeId(graph, to) || to;
    const { adjacency } = buildAdjacency(graph);
    const queue = [{ id: fromId, path: [fromId] }];
    const visited = new Set([fromId]);

    while (queue.length) {
      const current = queue.shift();
      if (current.id === toId) {
        const nodes = current.path.map((id) => graph.nodes.find((node) => node.id === id) || { id, type: 'reference', refId: id, label: id });
        const edges = [];
        for (let index = 0; index < current.path.length - 1; index += 1) {
          const left = current.path[index];
          const right = current.path[index + 1];
          const edge = graph.edges.find((item) => (item.from === left && item.to === right) || (item.from === right && item.to === left));
          if (edge) {
            edges.push(edge);
          }
        }
        return { from: fromId, to: toId, found: true, distance: current.path.length - 1, nodes, edges };
      }

      if (current.path.length - 1 >= maxDepth) {
        continue;
      }

      for (const neighborId of adjacency.get(current.id) || []) {
        if (!visited.has(neighborId)) {
          visited.add(neighborId);
          queue.push({ id: neighborId, path: [...current.path, neighborId] });
        }
      }
    }

    return { from: fromId, to: toId, found: false, distance: null, nodes: [], edges: [] };
  }

  async stats() {
    const graph = await this.readGraph();
    const nodeTypes = {};
    const edgeTypes = {};

    for (const node of graph.nodes) {
      nodeTypes[node.type] = (nodeTypes[node.type] || 0) + 1;
    }

    for (const edge of graph.edges) {
      edgeTypes[edge.type] = (edgeTypes[edge.type] || 0) + 1;
    }

    return {
      mode: graph.mode || 'local',
      nodeCount: graph.nodes.length,
      edgeCount: graph.edges.length,
      nodeTypes,
      edgeTypes,
      updatedAt: graph.updatedAt
    };
  }

  async exportSummary() {
    const graph = await this.readGraph();
    return graph;
  }
}
