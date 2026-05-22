import fs from 'node:fs/promises';
import path from 'node:path';

function stripVector(entry) {
  const { vector, ...rest } = entry;
  return rest;
}

function entryToMarkdown(entry) {
  const created = entry.createdAt
    ? new Date(entry.createdAt).toISOString().slice(0, 19).replace('T', ' ')
    : '';
  const tagsYaml = entry.tags?.length
    ? `tags:\n${entry.tags.map((t) => `  - ${t}`).join('\n')}`
    : 'tags: []';
  const linkLines = (entry.links || []).map((l) => `[[${l}]]`).join('  ');

  const frontmatter = [
    '---',
    `id: "${entry.id}"`,
    `type: ${entry.type || 'note'}`,
    `source: ${entry.source || 'cli'}`,
    `created: "${created}"`,
    `quality: ${entry.quality ?? 1}`,
    tagsYaml,
    '---',
  ].join('\n');

  const body = [entry.text || '', entry.links?.length ? `\n## Related\n${linkLines}` : '']
    .join('\n')
    .trim();

  return `${frontmatter}\n\n${body}\n`;
}

function episodeToMarkdown(episode) {
  const created = episode.createdAt
    ? new Date(episode.createdAt).toISOString().slice(0, 19).replace('T', ' ')
    : '';
  const tagsYaml = episode.tags?.length
    ? `tags:\n${episode.tags.map((t) => `  - ${t}`).join('\n')}`
    : 'tags: []';

  const frontmatter = [
    '---',
    `id: "${episode.id}"`,
    `type: episode`,
    `created: "${created}"`,
    tagsYaml,
    '---',
  ].join('\n');

  const linkLines = episode.links?.length
    ? `\n## Links\n${episode.links.map((l) => `[[${l}]]`).join('  ')}`
    : '';

  const body = [`# ${episode.title || episode.id}`, '', episode.text || '', linkLines]
    .join('\n')
    .trim();

  return `${frontmatter}\n\n${body}\n`;
}

function sessionToMarkdown(session) {
  const frontmatter = [
    '---',
    `id: "${session.sessionId || session.id || ''}"`,
    `type: session`,
    `started: "${session.startedAt || ''}"`,
    `ended: "${session.endedAt || ''}"`,
    '---',
  ].join('\n');

  const body = [
    `# Session: ${session.sessionId || session.id || 'unknown'}`,
    '',
    session.summary ? `## Summary\n${session.summary}` : '',
    session.memoriesCount !== undefined ? `\n**Memories saved:** ${session.memoriesCount}` : '',
  ]
    .filter(Boolean)
    .join('\n')
    .trim();

  return `${frontmatter}\n\n${body}\n`;
}

function stateToMarkdown(state) {
  if (!state) return '# Project State\n\n_No state recorded yet._\n';

  const sections = [
    '---',
    'type: project-state',
    '---',
    '',
    '# Project State',
    '',
    state.current_focus ? `## Current Focus\n${state.current_focus}` : '',
    state.last_session_summary ? `\n## Last Session\n${state.last_session_summary}` : '',
    state.last_completed?.length
      ? `\n## Last Completed\n${state.last_completed.map((t) => `- ${t}`).join('\n')}`
      : '',
    state.next_tasks?.length
      ? `\n## Next Tasks\n${state.next_tasks.map((t) => `- ${t}`).join('\n')}`
      : '',
    state.important_decisions?.length
      ? `\n## Important Decisions\n${state.important_decisions.map((d) => `- ${d}`).join('\n')}`
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  return `${sections}\n`;
}

function vaultIndexToMarkdown(projectName, stats) {
  const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
  const rows = [
    `| Memories | ${stats.memoryCount} |`,
    `| Episodes | ${stats.episodeCount} |`,
    `| Sessions | ${stats.sessionCount} |`,
    `| Docs     | ${stats.docCount} |`,
  ].join('\n');

  const sectionLinks = [
    '- [[state]] — Current project state',
    stats.memoryCount ? `- [[memories/index]] — ${stats.memoryCount} memories` : '',
    stats.episodeCount ? `- [[episodes/index]] — ${stats.episodeCount} episodes` : '',
    stats.sessionCount ? `- [[sessions/index]] — ${stats.sessionCount} sessions` : '',
    stats.docCount ? `- [[memory-docs/index]] — ${stats.docCount} documentation files` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return [
    '---',
    'type: vault-index',
    '---',
    '',
    `# ${projectName} — Memory Vault`,
    '',
    `> Last exported: ${now}`,
    '',
    '## Sections',
    '',
    sectionLinks,
    '',
    '## Stats',
    '',
    '| Type | Count |',
    '|------|-------|',
    rows,
  ].join('\n') + '\n';
}

async function safeReadDir(dir) {
  try {
    return await fs.readdir(dir);
  } catch {
    return [];
  }
}

async function safeReadJSON(filePath) {
  try {
    return JSON.parse(await fs.readFile(filePath, 'utf-8'));
  } catch {
    return null;
  }
}

function slugFromEntry(entry) {
  const ts = entry.createdAt
    ? entry.createdAt.slice(0, 19).replace('T', '-').replace(/:/g, '')
    : entry.id;
  return ts;
}

// Default outputDir is memory-os/obsidian/ — everything in one folder
export async function exportToObsidian(runtimeDir, memoryDocDir, outputDir, projectName = 'Project') {
  const dirs = ['memories', 'episodes', 'sessions', 'memory-docs'];
  await fs.mkdir(outputDir, { recursive: true });
  for (const d of dirs) {
    await fs.mkdir(path.join(outputDir, d), { recursive: true });
  }

  const stats = { memoryCount: 0, episodeCount: 0, sessionCount: 0, docCount: 0 };

  // Memories
  const entriesDir = path.join(runtimeDir, 'entries');
  const entryFiles = (await safeReadDir(entriesDir)).filter((f) => f.endsWith('.json'));
  for (const file of entryFiles) {
    const raw = await safeReadJSON(path.join(entriesDir, file));
    if (!raw) continue;
    const entry = stripVector(raw);
    const slug = slugFromEntry(entry);
    await fs.writeFile(path.join(outputDir, 'memories', `${slug}.md`), entryToMarkdown(entry));
    stats.memoryCount++;
  }
  if (stats.memoryCount) {
    const memFiles = (await safeReadDir(path.join(outputDir, 'memories')))
      .filter((f) => f.endsWith('.md') && f !== 'index.md')
      .sort()
      .reverse();
    const links = memFiles.map((f) => `- [[memories/${f.replace('.md', '')}]]`).join('\n');
    await fs.writeFile(path.join(outputDir, 'memories', 'index.md'), `# Memories\n\n${links}\n`);
  }

  // Episodes
  const episodesDir = path.join(runtimeDir, 'episodes');
  const episodeFiles = (await safeReadDir(episodesDir)).filter((f) => f.endsWith('.json'));
  for (const file of episodeFiles) {
    const episode = await safeReadJSON(path.join(episodesDir, file));
    if (!episode) continue;
    const slug = episode.id || file.replace('.json', '');
    await fs.writeFile(path.join(outputDir, 'episodes', `${slug}.md`), episodeToMarkdown(episode));
    stats.episodeCount++;
  }
  if (stats.episodeCount) {
    const epFiles = (await safeReadDir(path.join(outputDir, 'episodes')))
      .filter((f) => f.endsWith('.md') && f !== 'index.md')
      .map((f) => `- [[episodes/${f.replace('.md', '')}]]`)
      .join('\n');
    await fs.writeFile(path.join(outputDir, 'episodes', 'index.md'), `# Episodes\n\n${epFiles}\n`);
  }

  // Sessions
  const sessionsDir = path.join(runtimeDir, 'sessions');
  const sessionFiles = (await safeReadDir(sessionsDir)).filter((f) => f.endsWith('.json'));
  for (const file of sessionFiles) {
    const session = await safeReadJSON(path.join(sessionsDir, file));
    if (!session) continue;
    const slug = session.sessionId || session.id || file.replace('.json', '');
    await fs.writeFile(path.join(outputDir, 'sessions', `${slug}.md`), sessionToMarkdown(session));
    stats.sessionCount++;
  }
  if (stats.sessionCount) {
    const sesFiles = (await safeReadDir(path.join(outputDir, 'sessions')))
      .filter((f) => f.endsWith('.md') && f !== 'index.md')
      .map((f) => `- [[sessions/${f.replace('.md', '')}]]`)
      .join('\n');
    await fs.writeFile(
      path.join(outputDir, 'sessions', 'index.md'),
      `# Sessions\n\n${sesFiles}\n`,
    );
  }

  // Project state
  const state = await safeReadJSON(path.join(runtimeDir, 'project-state.json'));
  await fs.writeFile(path.join(outputDir, 'state.md'), stateToMarkdown(state));

  // Memory docs (memory/*.md)
  if (memoryDocDir) {
    const docFiles = (await safeReadDir(memoryDocDir)).filter((f) => f.endsWith('.md'));
    for (const file of docFiles) {
      await fs.copyFile(path.join(memoryDocDir, file), path.join(outputDir, 'memory-docs', file));
      stats.docCount++;
    }
    if (stats.docCount) {
      const docLinks = (await safeReadDir(path.join(outputDir, 'memory-docs')))
        .filter((f) => f.endsWith('.md') && f !== 'index.md')
        .map((f) => `- [[memory-docs/${f.replace('.md', '')}]]`)
        .join('\n');
      await fs.writeFile(
        path.join(outputDir, 'memory-docs', 'index.md'),
        `# Memory Docs\n\n${docLinks}\n`,
      );
    }
  }

  // Vault index
  await fs.writeFile(path.join(outputDir, 'index.md'), vaultIndexToMarkdown(projectName, stats));

  return { outputDir, ...stats };
}
