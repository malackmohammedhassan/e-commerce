#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';
import { MemoryOS } from './memory-os.js';
import { formatProjectState } from './context-builder.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function printUsage() {
  console.log(`Memory OS v2.1.0 - Enhanced Edition

Usage:
  memory-os init [rootDir] [--mode local|hybrid|advanced]
  memory-os remember <text...>
  memory-os ingest <markdownPath>
  memory-os recall <query...>
  memory-os rag-recall <query...>
  memory-os context <query...>
  memory-os optimized-context <query...> [--max-tokens <number>]
  memory-os state
  memory-os state update [--json <json>] [--focus <text>] [--summary <text>] [--completed <text...>] [--next <text...>] [--decision <text...>]
  memory-os summarize [limit]
  memory-os episodes list
  memory-os episodes add <title...> --text <text...>
  memory-os graph status
  memory-os graph neighbors <id> [depth]
  memory-os graph path <fromId> <toId>
  memory-os graph sync
  memory-os session start [--session-id <id>]
  memory-os session end <summary...>
  memory-os session history [limit]
  memory-os session auto-save <query...>
  memory-os uninstall plan [move|claude|delete]
  memory-os uninstall move --target <dir> [--yes]
  memory-os uninstall claude --target <file> [--yes]
  memory-os uninstall delete [--yes]
  memory-os obsidian-export [--output <path>] [--name <projectName>]
  memory-os whats-new
  memory-os status
  memory-os version
  memory-os mode [local|hybrid|advanced]
`);
}

function parseArgs(argv) {
  const [command, ...rest] = argv;
  return { command, rest };
}

function readMode(args, fallback = 'local') {
  const modeFlagIndex = args.findIndex((value) => value === '--mode');
  if (modeFlagIndex >= 0 && args[modeFlagIndex + 1]) {
    return args[modeFlagIndex + 1];
  }
  return fallback;
}

function withoutFlags(args) {
  return args.filter((value, index, list) => {
    const flagIndex = list.findIndex((item) => item === '--mode');
    if (flagIndex >= 0 && (index === flagIndex || index === flagIndex + 1)) {
      return false;
    }
    return true;
  });
}

function parseTextArg(args, flag = '--text') {
  const flagIndex = args.findIndex((value) => value === flag);
  if (flagIndex >= 0) {
    return args.slice(flagIndex + 1).join(' ').trim();
  }
  return args.join(' ').trim();
}

function parseTargetPath(args) {
  const targetIndex = args.findIndex((value) => value === '--target');
  if (targetIndex >= 0 && args[targetIndex + 1]) {
    return args[targetIndex + 1];
  }
  return null;
}

function parseFlagValue(args, flag) {
  const flagIndex = args.findIndex((value) => value === flag);
  if (flagIndex >= 0 && args[flagIndex + 1] && !args[flagIndex + 1].startsWith('--')) {
    return args[flagIndex + 1];
  }
  return null;
}

function parseRepeatedFlagValues(args, flag) {
  const values = [];
  for (let index = 0; index < args.length; index += 1) {
    if (args[index] === flag && args[index + 1] && !args[index + 1].startsWith('--')) {
      values.push(args[index + 1]);
    }
  }
  return values;
}

function parseStateUpdateArgs(args) {
  const updates = {};
  const jsonValue = parseFlagValue(args, '--json');
  if (jsonValue) {
    const parsed = JSON.parse(jsonValue);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      Object.assign(updates, parsed);
    }
  }

  const focus = parseFlagValue(args, '--focus') || parseFlagValue(args, '--current-focus');
  if (focus) {
    updates.current_focus = focus;
  }

  const summary = parseFlagValue(args, '--summary');
  if (summary) {
    updates.last_session_summary = summary;
  }

  const completed = parseRepeatedFlagValues(args, '--completed').concat(parseRepeatedFlagValues(args, '--last-completed'));
  if (completed.length) {
    updates.last_completed = completed;
  }

  const nextTasks = parseRepeatedFlagValues(args, '--next').concat(parseRepeatedFlagValues(args, '--next-task'));
  if (nextTasks.length) {
    updates.next_tasks = nextTasks;
  }

  const decisions = parseRepeatedFlagValues(args, '--decision').concat(parseRepeatedFlagValues(args, '--important-decision'));
  if (decisions.length) {
    updates.important_decisions = decisions;
  }

  return updates;
}

function parseYes(args) {
  return args.includes('--yes') || args.includes('-y');
}

async function run() {
  const { command, rest } = parseArgs(process.argv.slice(2));
  const rootDir = process.cwd();
  const kit = new MemoryOS({ rootDir });

  if (!command || command === 'help' || command === '--help' || command === '-h') {
    printUsage();
    return;
  }

  if (command === 'init') {
    const targetRoot = rest[0] && !rest[0].startsWith('--') ? path.resolve(rootDir, rest[0]) : rootDir;
    const mode = readMode(rest, 'local');
    const targetKit = new MemoryOS({ rootDir: targetRoot, mode });
    await targetKit.init({ mode });
    console.log(`Initialized memory OS at ${targetRoot} in ${mode} mode`);
    return;
  }

  await kit.init();

  if (command === 'remember') {
    const text = parseTextArg(rest);
    const entry = await kit.remember({ text, source: 'cli' });
    console.log(JSON.stringify(entry, null, 2));
    return;
  }

  if (command === 'ingest') {
    const markdownPath = rest[0];
    if (!markdownPath) {
      throw new Error('Missing markdown path.');
    }
    const entries = await kit.ingestMarkdown(markdownPath);
    console.log(JSON.stringify(entries, null, 2));
    return;
  }

  if (command === 'recall') {
    const query = parseTextArg(rest);
    const results = await kit.recall(query);
    console.log(JSON.stringify(results, null, 2));
    return;
  }

  if (command === 'context') {
    const query = parseTextArg(rest);
    const projectState = await kit.loadProjectState();
    const context = await kit.buildContext(query, { projectState });
    console.log(context.context || 'No context found.');
    return;
  }

  if (command === 'state') {
    const subcommand = rest[0];
    if (!subcommand) {
      const projectState = await kit.loadProjectState();
      console.log(formatProjectState(projectState));
      return;
    }
    if (subcommand === 'update') {
      const updates = parseStateUpdateArgs(rest.slice(1));
      if (!Object.keys(updates).length) {
        throw new Error('Missing project state updates.');
      }
      const projectState = await kit.updateProjectState(updates);
      console.log(JSON.stringify(projectState, null, 2));
      return;
    }
    throw new Error('Unknown state subcommand. Use state or state update.');
  }

  if (command === 'summarize') {
    const limit = Number(rest[0] || 5);
    const summary = await kit.summarize(Number.isFinite(limit) ? limit : 5);
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  if (command === 'episodes') {
    const subcommand = rest[0];
    if (subcommand === 'list') {
      const episodes = await kit.listEpisodes();
      console.log(JSON.stringify(episodes, null, 2));
      return;
    }
    if (subcommand === 'add') {
      const title = rest.slice(1).filter((value) => value !== '--text').join(' ').trim();
      const text = parseTextArg(rest, '--text');
      const episode = await kit.addEpisode({ title, text });
      console.log(JSON.stringify(episode, null, 2));
      return;
    }
    throw new Error('Unknown episodes subcommand. Use list or add.');
  }

  if (command === 'graph') {
    const subcommand = rest[0] || 'status';
    if (subcommand === 'status') {
      console.log(JSON.stringify(await kit.graphStatus(), null, 2));
      return;
    }
    if (subcommand === 'sync') {
      console.log(JSON.stringify(await kit.syncGraph(), null, 2));
      return;
    }
    if (subcommand === 'neighbors') {
      const target = rest[1];
      const depth = Number(rest[2] || 1);
      if (!target) {
        throw new Error('Missing graph node id for neighbors.');
      }
      console.log(JSON.stringify(await kit.graphNeighbors(target, Number.isFinite(depth) ? depth : 1), null, 2));
      return;
    }
    if (subcommand === 'path') {
      const from = rest[1];
      const to = rest[2];
      if (!from || !to) {
        throw new Error('Missing from/to ids for graph path.');
      }
      console.log(JSON.stringify(await kit.graphPath(from, to), null, 2));
      return;
    }
    throw new Error('Unknown graph subcommand. Use status, sync, neighbors, or path.');
  }

  if (command === 'uninstall') {
    const action = rest[0] || 'plan';
    const targetPath = parseTargetPath(rest);
    const yes = parseYes(rest);

    if (action === 'plan') {
      const plan = await kit.uninstall(rest[1] || 'delete', { targetPath });
      console.log(JSON.stringify(plan, null, 2));
      return;
    }

    const result = await kit.uninstall(action, { targetPath, yes });
    if (!yes) {
      console.log(JSON.stringify(result, null, 2));
      console.log('Re-run with --yes after reviewing the warnings above.');
      return;
    }
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  if (command === 'status') {
    const status = await kit.status();
    console.log(JSON.stringify(status, null, 2));
    return;
  }

  if (command === 'version') {
    try {
      const versionFile = path.join(import.meta.url.replace('file:///', ''), '../../.memory-os/VERSION.json');
      const projectPath = process.cwd();
      const localVersionPath = path.join(projectPath, 'memory-os', '.memory-os', 'VERSION.json');
      
      let localVersion = 'unknown';
      let localCodename = 'Unknown';
      
      if (await import('fs').then(fs => fs.promises.stat(localVersionPath).catch(() => null))) {
        const fs = await import('fs');
        const versionData = JSON.parse(await fs.promises.readFile(localVersionPath, 'utf-8'));
        localVersion = versionData.version;
        localCodename = versionData.codename;
      }
      
      console.log(`
╔════════════════════════════════════════════════════════════════╗
║                   MEMORY-OS VERSION INFO                       ║
╚════════════════════════════════════════════════════════════════╝

Current Project Version: v${localVersion} (${localCodename})

Features in this version:
${['  • RAG search with BM25 algorithm (rag-recall)', '  • Session management (start, end, history, auto-save)', '  • Large context handler (32K tokens)', '  • Auto-recall for sessions < 24h', '  • Boot system integration (/revup)', '  • Feature verification', '  • Memory preservation (100%)'].join('\n')}

To update to the latest version, run: /revup-memory-os-update

For more info, see: VERSION.md
`);
      return;
    } catch (err) {
      console.log(`Memory OS v2.1.0 (Enhanced Edition)`);
      return;
    }
  }

  if (command === 'rag-recall') {
    const query = parseTextArg(rest);
    const results = await kit.ragRecall(query);
    console.log(JSON.stringify(results, null, 2));
    return;
  }

  if (command === 'optimized-context') {
    const query = parseTextArg(rest);
    const maxTokensFlagIndex = rest.findIndex((v) => v === '--max-tokens');
    const maxTokens = maxTokensFlagIndex >= 0 && rest[maxTokensFlagIndex + 1] ? Number(rest[maxTokensFlagIndex + 1]) : 32000;
    const projectState = await kit.loadProjectState();
    const context = await kit.buildOptimizedContext(query, { projectState, maxContextTokens: maxTokens });
    console.log(context.context || 'No context found.');
    console.log(`\n[Utilization: ${context.utilization}% | Tokens: ${context.usedTokens}/${context.maxTokens}]`);
    return;
  }

  if (command === 'session') {
    const subcommand = rest[0];
    if (subcommand === 'start') {
      const sessionIdFlagIndex = rest.findIndex((v) => v === '--session-id');
      const sessionId = sessionIdFlagIndex >= 0 && rest[sessionIdFlagIndex + 1] ? rest[sessionIdFlagIndex + 1] : undefined;
      const result = await kit.startSession({ sessionId, autoRecall: true });
      console.log(JSON.stringify(result, null, 2));
      return;
    }
    if (subcommand === 'end') {
      const summary = parseTextArg(rest.slice(1));
      if (!summary) {
        throw new Error('Missing session summary.');
      }
      const result = await kit.endSession(summary);
      console.log(JSON.stringify(result, null, 2));
      return;
    }
    if (subcommand === 'history') {
      const limit = Number(rest[1] || 10);
      const history = await kit.getSessionHistory(Number.isFinite(limit) ? limit : 10);
      console.log(JSON.stringify(history, null, 2));
      return;
    }
    if (subcommand === 'auto-save') {
      const query = parseTextArg(rest.slice(1));
      if (!query) {
        throw new Error('Missing query for auto-save.');
      }
      const projectState = await kit.loadProjectState();
      const contextData = await kit.buildOptimizedContext(query, { projectState });
      const result = await kit.autoSaveSession(query, contextData);
      console.log(JSON.stringify(result, null, 2));
      return;
    }
    throw new Error('Unknown session subcommand. Use start, end, history, or auto-save.');
  }

  if (command === 'obsidian-export') {
    const outputFlagIndex = rest.findIndex((v) => v === '--output');
    const outputPath =
      outputFlagIndex >= 0 && rest[outputFlagIndex + 1]
        ? path.resolve(rootDir, rest[outputFlagIndex + 1])
        : path.resolve(rootDir, 'obsidian');
    const nameFlagIndex = rest.findIndex((v) => v === '--name');
    const projectName =
      nameFlagIndex >= 0 && rest[nameFlagIndex + 1]
        ? rest[nameFlagIndex + 1]
        : path.basename(path.resolve(rootDir, '..'));
    const { exportToObsidian } = await import('./export-obsidian.js');
    const runtimeDir = path.join(rootDir, '.memory-os');
    const memoryDocDir = path.join(rootDir, 'memory');
    const result = await exportToObsidian(runtimeDir, memoryDocDir, outputPath, projectName);
    console.log(`Obsidian vault exported to: ${result.outputDir}`);
    console.log(JSON.stringify({ memories: result.memoryCount, episodes: result.episodeCount, sessions: result.sessionCount, docs: result.docCount }, null, 2));
    return;
  }

  if (command === 'whats-new') {
    try {
      const { readFile } = await import('node:fs/promises');
      const whatsnewPath = path.join(__dirname, '..', 'docs', 'guides', 'WHATS_NEW.md');
      const content = await readFile(whatsnewPath, 'utf-8');
      console.log(content);
    } catch {
      console.log('Memory OS v2.1.0 — run "node ./src/cli.js version" for details.');
    }
    return;
  }

  if (command === 'mode') {
    const mode = rest[0];
    if (!mode) {
      const status = await kit.status();
      console.log(status.mode);
      return;
    }
    const next = await kit.setMode(mode);
    console.log(JSON.stringify(next, null, 2));
    return;
  }

  printUsage();
}

run().catch((error) => {
  console.error(error.message || error);
  process.exitCode = 1;
});
