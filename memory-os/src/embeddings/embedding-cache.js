import { promises as fs } from 'node:fs';
import path from 'node:path';

function safeId(value) {
  return String(value).replace(/[^a-zA-Z0-9._-]/g, '-');
}

export class EmbeddingCache {
  constructor(cacheDir) {
    this.cacheDir = cacheDir;
  }

  async get(key) {
    const filePath = path.join(this.cacheDir, `${safeId(key)}.json`);
    try {
      const raw = await fs.readFile(filePath, 'utf8');
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  async set(key, value) {
    const filePath = path.join(this.cacheDir, `${safeId(key)}.json`);
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
    return value;
  }
}
