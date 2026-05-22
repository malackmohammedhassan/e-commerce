#!/usr/bin/env node
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MemoryOS } from '../src/memory-os.js';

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

async function main() {
  const harnessRoot = path.dirname(fileURLToPath(import.meta.url));
  const fixtureRoot = path.join(harnessRoot, 'fixtures', 'fake-project');
  const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'memory-os-starter-'));
  const projectRoot = path.join(tempRoot, 'fake-project');

  await copyTree(fixtureRoot, projectRoot);

  const kit = new MemoryOS({ rootDir: projectRoot, mode: 'advanced', maxResults: 5 });
  await kit.init({ mode: 'advanced' });
  await kit.remember({ id: 'rule-1', type: 'rule', text: 'One unified memory OS should power all agent workflows.', tags: ['rule'] });
  await kit.ingestMarkdown('docs/architecture.md');
  await kit.addEpisode({ id: 'episode-1', title: 'OS merge', text: 'We merged the memory systems into one OS.', tags: ['merge'] });
  const recallResults = await kit.recall('unified memory os');
  const context = await kit.buildContext('project continuity');
  const status = await kit.status();

  const assertions = [
    ['recall works', recallResults.length > 0],
    ['episodes tracked', status.episodeCount >= 1],
    ['context built', context.context.length > 0],
    ['mode advanced', status.mode === 'advanced']
  ];

  const failed = assertions.filter(([, passed]) => !passed);
  if (failed.length) {
    throw new Error(`Harness failed: ${failed.map(([name]) => name).join(', ')}`);
  }

  console.log('Memory OS starter harness passed');
  console.log(JSON.stringify({
    projectRoot,
    recallTop: recallResults[0]?.id,
    episodeCount: status.episodeCount,
    contextPreview: context.context.slice(0, 240)
  }, null, 2));
}

main().catch((error) => {
  console.error(error.message || error);
  process.exitCode = 1;
});
