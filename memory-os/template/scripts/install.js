#!/usr/bin/env node
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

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
      try {
        await fs.access(targetPath);
      } catch {
        await fs.mkdir(path.dirname(targetPath), { recursive: true });
        await fs.copyFile(sourcePath, targetPath);
      }
    }
  }
}

async function main() {
  const targetDir = process.argv[2] ? path.resolve(process.cwd(), process.argv[2]) : process.cwd();
  const templateRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  if (path.resolve(targetDir) === path.resolve(templateRoot)) {
    console.log(`Prepared memory OS starter layout at ${targetDir}`);
    return;
  }
  await copyTree(templateRoot, targetDir);
  console.log(`Prepared memory OS starter layout at ${targetDir}`);
}

main().catch((error) => {
  console.error(error.message || error);
  process.exitCode = 1;
});
