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
  const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'memory-os-'));
  const projectRoot = path.join(tempRoot, 'fake-project');

  await copyTree(fixtureRoot, projectRoot);

  const localKit = new MemoryOS({ rootDir: projectRoot, mode: 'local', maxResults: 5 });
  await localKit.init({ mode: 'local' });
  await localKit.remember({ id: 'local-1', type: 'rule', text: 'Keep memory local and structured.', tags: ['local'] });
  await localKit.ingestMarkdown('docs/architecture.md');
  const localRecall = await localKit.recall('local memory and architecture');

  const hybridKit = new MemoryOS({ rootDir: projectRoot, mode: 'hybrid', maxResults: 5 });
  await hybridKit.init({ mode: 'hybrid' });
  await hybridKit.remember({ id: 'hybrid-1', type: 'rule', text: 'Motion should feel cinematic and physical.', tags: ['motion'] });
  const hybridRecall = await hybridKit.recall('cinematic motion and physical movement');

  const advancedKit = new MemoryOS({ rootDir: projectRoot, mode: 'advanced', maxResults: 5 });
  await advancedKit.init({ mode: 'advanced' });
  await advancedKit.addEpisode({ id: 'episode-1', title: 'Architecture freeze', text: 'We committed to a unified memory OS.', tags: ['architecture'] });
  const advancedStatus = await advancedKit.status();
  const context = await advancedKit.buildContext('unified memory continuity');

  const assertions = [
    ['local recall works', localRecall.length > 0],
    ['hybrid recall works', hybridRecall.length > 0],
    ['advanced episodes tracked', advancedStatus.episodeCount >= 1],
    ['context built', context.context.length > 0],
    ['mode recorded', advancedStatus.mode === 'advanced']
  ];

  const failed = assertions.filter(([, passed]) => !passed);
  if (failed.length) {
    throw new Error(`Harness failed: ${failed.map(([name]) => name).join(', ')}`);
  }

  console.log('Memory OS harness passed');
  console.log(JSON.stringify({
    projectRoot,
    localRecall: localRecall[0]?.id,
    hybridRecall: hybridRecall[0]?.id,
    episodeCount: advancedStatus.episodeCount,
    contextPreview: context.context.slice(0, 240)
  }, null, 2));
}

main().catch((error) => {
  console.error(error.message || error);
  process.exitCode = 1;
});
