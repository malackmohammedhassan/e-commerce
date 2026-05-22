import { promises as fs } from 'node:fs';
import path from 'node:path';

function nowIso() {
  return new Date().toISOString();
}

function warningLines(action, rootDir, targetPath) {
  const lines = [
    `Warning 1/3: ${action} will change the durable memory layer for ${rootDir}.`,
    `Warning 2/3: export or move first if you need project continuity, graph state, or episode history.`,
    `Warning 3/3: once delete runs, recovery depends on external backups; the memory OS cannot undo it.`
  ];

  if (targetPath) {
    lines[0] = `Warning 1/3: ${action} will write to ${targetPath} and may overwrite existing memory exports if you reuse the same path.`;
  }

  return lines;
}

async function copyTree(sourceDir, targetDir) {
  const items = await fs.readdir(sourceDir, { withFileTypes: true });
  await fs.mkdir(targetDir, { recursive: true });

  for (const item of items) {
    const sourcePath = path.join(sourceDir, item.name);
    const targetPath = path.join(targetDir, item.name);

    if (item.isDirectory()) {
      await copyTree(sourcePath, targetPath);
      continue;
    }

    if (item.isFile()) {
      await fs.mkdir(path.dirname(targetPath), { recursive: true });
      await fs.copyFile(sourcePath, targetPath);
    }
  }
}

export class MemoryUninstaller {
  constructor(store, graph) {
    this.store = store;
    this.graph = graph;
  }

  getWarnings(action, targetPath) {
    return warningLines(action, this.store.rootDir, targetPath);
  }

  plan(action, options = {}) {
    const targetPath = options.targetPath || null;
    return {
      action,
      targetPath,
      warnings: this.getWarnings(action, targetPath),
      importantInfo: [
        'Graph links, episodes, and runtime state live under .memory-os/.',
        'Project notes live under memory/ and should be exported before deletion if you want continuity.',
        'Claude exports are generated as a portable markdown summary you can paste into CLAUDE.md.'
      ],
      timestamp: nowIso()
    };
  }

  async exportToTarget(targetDir) {
    const resolvedTarget = path.resolve(this.store.rootDir, targetDir);
    await fs.mkdir(resolvedTarget, { recursive: true });
    const sourceMemoryDir = path.join(this.store.rootDir, 'memory');
    const targetMemoryDir = path.join(resolvedTarget, 'memory');

    try {
      await fs.access(sourceMemoryDir);
      await copyTree(sourceMemoryDir, targetMemoryDir);
    } catch {
      // no local memory docs to export
    }

    await copyTree(this.store.runtimeDir, path.join(resolvedTarget, '.memory-os'));

    const graph = await this.graph.exportSummary();
    await fs.writeFile(path.join(resolvedTarget, 'memory-os-export.json'), `${JSON.stringify(graph, null, 2)}\n`, 'utf8');

    return {
      action: 'move',
      targetPath: resolvedTarget,
      exportedMemory: true,
      exportedRuntime: true,
      exportedGraph: true
    };
  }

  async exportClaude(targetFile) {
    const resolvedTarget = path.resolve(this.store.rootDir, targetFile || 'CLAUDE.memory.md');
    const snapshot = await this.store.snapshot();
    const graphStats = await this.graph.stats();
    const lines = [
      '# Memory OS Claude Export',
      '',
      `- mode: ${snapshot.config?.mode || 'local'}`,
      `- entries: ${snapshot.entryCount}`,
      `- episodes: ${snapshot.episodeCount}`,
      `- graph nodes: ${graphStats.nodeCount}`,
      `- graph edges: ${graphStats.edgeCount}`,
      '',
      '## Important Memory Rules',
      '',
      '- Read the memory docs before large edits.',
      '- Keep durable knowledge in markdown memory files.',
      '- Use the memory CLI to retrieve context before changes.',
      '- Do not bypass the memory OS.'
    ];

    await fs.mkdir(path.dirname(resolvedTarget), { recursive: true });
    await fs.writeFile(resolvedTarget, `${lines.join('\n')}\n`, 'utf8');

    return {
      action: 'claude',
      targetPath: resolvedTarget,
      exportedSummary: true,
      graphStats
    };
  }

  async deleteMemory(options = {}) {
    const removed = [];

    for (const relativePath of ['.memory-os', 'memory']) {
      const absolutePath = path.join(this.store.rootDir, relativePath);
      try {
        await fs.rm(absolutePath, { recursive: true, force: true });
        removed.push(relativePath);
      } catch {
        // ignore missing paths
      }
    }

    return {
      action: 'delete',
      removed,
      note: 'Project-level memory assets were removed. Remove memory scripts from package.json manually if you no longer want the CLI hooks.'
    };
  }

  async execute(action, options = {}) {
    const plan = this.plan(action, options);
    if (!options.yes) {
      return {
        ...plan,
        requiresConfirmation: true
      };
    }

    if (action === 'move') {
      if (!options.targetPath) {
        throw new Error('Missing targetPath for move action.');
      }
      return this.exportToTarget(options.targetPath);
    }

    if (action === 'claude') {
      return this.exportClaude(options.targetPath);
    }

    if (action === 'delete') {
      return this.deleteMemory(options);
    }

    throw new Error(`Unknown uninstall action: ${action}`);
  }
}
