import { promises as fs } from 'node:fs';
import path from 'node:path';

function safeId(value) {
  return String(value).replace(/[^a-zA-Z0-9._-]/g, '-');
}

export class FileSystemMemory {
  constructor(rootDir) {
    this.rootDir = path.resolve(rootDir);
    this.runtimeDir = path.join(this.rootDir, '.memory-os');
    this.entriesDir = path.join(this.runtimeDir, 'entries');
    this.episodesDir = path.join(this.runtimeDir, 'episodes');
    this.cacheDir = path.join(this.runtimeDir, 'cache');
    this.graphPath = path.join(this.runtimeDir, 'graph.json');
    this.configPath = path.join(this.runtimeDir, 'config.json');
    this.registryPath = path.join(this.runtimeDir, 'registry.json');
    this.indexPath = path.join(this.runtimeDir, 'index.json');
  }

  async init(config = {}) {
    await fs.mkdir(this.entriesDir, { recursive: true });
    await fs.mkdir(this.episodesDir, { recursive: true });
    await fs.mkdir(this.cacheDir, { recursive: true });
    await this.writeJSON(this.graphPath, {
      version: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      mode: config.mode || 'local',
      nodes: [],
      edges: []
    });
    await this.writeJSON(this.configPath, {
      version: 1,
      createdAt: new Date().toISOString(),
      rootDir: this.rootDir,
      mode: config.mode || 'local'
    });
    await this.writeJSON(this.registryPath, {
      version: 1,
      entries: [],
      episodes: []
    });
    await this.writeJSON(this.indexPath, {
      version: 1,
      entries: []
    });
  }

  async ensureReady() {
    await fs.mkdir(this.entriesDir, { recursive: true });
    await fs.mkdir(this.episodesDir, { recursive: true });
    await fs.mkdir(this.cacheDir, { recursive: true });

    for (const [filePath, seed] of [
      [this.graphPath, { version: 1, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), mode: 'local', nodes: [], edges: [] }],
      [this.configPath, { version: 1, createdAt: new Date().toISOString(), rootDir: this.rootDir, mode: 'local' }],
      [this.registryPath, { version: 1, entries: [], episodes: [] }],
      [this.indexPath, { version: 1, entries: [] }]
    ]) {
      try {
        await fs.access(filePath);
      } catch {
        await this.writeJSON(filePath, seed);
      }
    }
  }

  async readJSON(filePath) {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  }

  async writeJSON(filePath, value) {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
  }

  async listJsonFiles(dirPath) {
    await this.ensureReady();
    const items = await fs.readdir(dirPath, { withFileTypes: true });
    return items
      .filter((item) => item.isFile() && item.name.endsWith('.json'))
      .map((item) => path.join(dirPath, item.name));
  }

  async loadEntries() {
    const files = await this.listJsonFiles(this.entriesDir);
    const entries = [];
    for (const filePath of files) {
      entries.push(await this.readJSON(filePath));
    }
    return entries.sort((left, right) => new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime());
  }

  async loadEpisodes() {
    const files = await this.listJsonFiles(this.episodesDir);
    const episodes = [];
    for (const filePath of files) {
      episodes.push(await this.readJSON(filePath));
    }
    return episodes.sort((left, right) => new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime());
  }

  async saveEntry(entry) {
    await this.ensureReady();
    const id = safeId(entry.id);
    const filePath = path.join(this.entriesDir, `${id}.json`);
    const nextEntry = {
      ...entry,
      id,
      updatedAt: new Date().toISOString()
    };
    await this.writeJSON(filePath, nextEntry);

    const registry = await this.readJSON(this.registryPath);
    const filtered = registry.entries.filter((item) => item.id !== id);
    filtered.push({
      id,
      type: nextEntry.type,
      source: nextEntry.source,
      updatedAt: nextEntry.updatedAt,
      tags: nextEntry.tags || [],
      links: nextEntry.links || [],
      mode: nextEntry.mode || 'local',
      vectorDimension: Array.isArray(nextEntry.vector) ? nextEntry.vector.length : 0
    });
    await this.writeJSON(this.registryPath, {
      version: 1,
      entries: filtered,
      episodes: registry.episodes || []
    });

    const index = await this.readJSON(this.indexPath);
    const nextIndex = index.entries.filter((item) => item.id !== id);
    nextIndex.push({ id, updatedAt: nextEntry.updatedAt, type: nextEntry.type, source: nextEntry.source });
    await this.writeJSON(this.indexPath, { version: 1, entries: nextIndex });
    return nextEntry;
  }

  async saveEpisode(episode) {
    await this.ensureReady();
    const id = safeId(episode.id);
    const filePath = path.join(this.episodesDir, `${id}.json`);
    const nextEpisode = {
      ...episode,
      id,
      updatedAt: new Date().toISOString()
    };
    await this.writeJSON(filePath, nextEpisode);

    const registry = await this.readJSON(this.registryPath);
    const episodes = registry.episodes.filter((item) => item.id !== id);
    episodes.push({ id, title: nextEpisode.title, updatedAt: nextEpisode.updatedAt, links: nextEpisode.links || [] });
    await this.writeJSON(this.registryPath, {
      version: 1,
      entries: registry.entries || [],
      episodes
    });
    return nextEpisode;
  }

  async deleteEntry(id) {
    const safeEntryId = safeId(id);
    await fs.rm(path.join(this.entriesDir, `${safeEntryId}.json`), { force: true });
    const registry = await this.readJSON(this.registryPath);
    await this.writeJSON(this.registryPath, {
      version: 1,
      entries: registry.entries.filter((item) => item.id !== safeEntryId),
      episodes: registry.episodes || []
    });
  }

  async getConfig() {
    await this.ensureReady();
    return this.readJSON(this.configPath);
  }

  async setConfig(nextConfig) {
    const current = await this.getConfig();
    const merged = { ...current, ...nextConfig, updatedAt: new Date().toISOString() };
    await this.writeJSON(this.configPath, merged);
    return merged;
  }

  async snapshot() {
    await this.ensureReady();
    const [entries, episodes, config] = await Promise.all([this.loadEntries(), this.loadEpisodes(), this.getConfig()]);
    return {
      rootDir: this.rootDir,
      runtimeDir: this.runtimeDir,
      entryCount: entries.length,
      episodeCount: episodes.length,
      entries,
      episodes,
      config
    };
  }
}
