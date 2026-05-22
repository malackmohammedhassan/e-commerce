import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { MemoryOS } from '../src/memory-os.js';
import { AGENT_PROTOCOL } from '../src/agents/protocols.js';
import { MemoryUninstaller } from '../src/uninstall.js';

async function makeTempProject() {
  const rootDir = await fs.mkdtemp(path.join(os.tmpdir(), 'memory-os-test-'));
  await fs.mkdir(path.join(rootDir, 'docs'), { recursive: true });
  await fs.mkdir(path.join(rootDir, 'memory'), { recursive: true });
  await fs.writeFile(path.join(rootDir, 'docs', 'architecture.md'), '# Architecture\n\nUnified memory OS should preserve project continuity.\n', 'utf8');
  await fs.writeFile(path.join(rootDir, 'memory', 'rules.md'), '# Rules\n\nKeep memory unified and local-first.\n', 'utf8');
  return rootDir;
}

test('agent protocol is present', () => {
  assert.ok(AGENT_PROTOCOL.includes('Memory exists locally'));
});

test('memory os supports local, hybrid, and advanced modes', async () => {
  const rootDir = await makeTempProject();

  const localKit = new MemoryOS({ rootDir, mode: 'local', maxResults: 5 });
  await localKit.init({ mode: 'local' });
  await localKit.remember({ id: 'local-rule', type: 'rule', text: 'Keep the memory operating system unified.', tags: ['local'] });
  const localRecall = await localKit.recall('unified memory');
  const localStatus = await localKit.status();

  const hybridKit = new MemoryOS({ rootDir, mode: 'hybrid', maxResults: 5 });
  await hybridKit.init({ mode: 'hybrid' });
  await hybridKit.remember({ id: 'hybrid-rule', type: 'rule', text: 'Hybrid mode enables vector retrieval.', tags: ['vector'] });
  const hybridRecall = await hybridKit.recall('vector retrieval mode');

  const advancedKit = new MemoryOS({ rootDir, mode: 'advanced', maxResults: 5 });
  await advancedKit.init({ mode: 'advanced' });
  await advancedKit.addEpisode({ id: 'episode-rule', title: 'Episode', text: 'We merged memory systems into one OS.', tags: ['episode'] });
  const advancedStatus = await advancedKit.status();
  const context = await advancedKit.buildContext('project continuity');
  const summary = await advancedKit.summarize(3);

  assert.ok(localRecall.length > 0);
  assert.equal(localStatus.mode, 'local');
  assert.ok(hybridRecall.length > 0);
  assert.equal(advancedStatus.mode, 'advanced');
  assert.ok(advancedStatus.episodeCount >= 1);
  assert.ok(context.context.length > 0);
  assert.ok(summary.length > 0);
  const graphStatus = await advancedKit.graphStatus();
  const graphNeighbors = await advancedKit.graphNeighbors('episode-rule', 2);
  const linkedEpisode = await advancedKit.addEpisode({
    id: 'episode-linked',
    title: 'Linked Episode',
    text: 'This episode is explicitly connected to the hybrid rule.',
    tags: ['episode'],
    sourceEntry: 'hybrid-rule',
    links: ['hybrid-rule']
  });
  const graphPath = await advancedKit.graphPath(linkedEpisode.id, 'entry:hybrid-rule', 4);

  assert.ok(graphStatus.nodeCount >= 1);
  assert.ok(graphNeighbors.nodeCount >= 1);
  assert.ok(graphPath.found);
});

test('uninstall warnings and plans are present', async () => {
  const rootDir = await makeTempProject();
  const kit = new MemoryOS({ rootDir, mode: 'advanced', maxResults: 5 });
  await kit.init({ mode: 'advanced' });

  const uninstaller = new MemoryUninstaller(kit.store, kit.graph);
  const plan = uninstaller.plan('delete');

  assert.equal(plan.warnings.length, 3);
  assert.ok(plan.importantInfo.length >= 3);
  assert.ok(plan.warnings[0].includes('Warning 1/3'));
});
