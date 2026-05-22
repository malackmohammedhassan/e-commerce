import { promises as fs } from 'node:fs';
import path from 'node:path';

function chunkText(text, chunkSize, overlap) {
  const normalized = String(text).replace(/\r\n/g, '\n').trim();
  if (!normalized) {
    return [];
  }

  const paragraphs = normalized.split(/\n{2,}/g);
  const chunks = [];
  let current = '';

  for (const paragraph of paragraphs) {
    const candidate = current ? `${current}\n\n${paragraph}` : paragraph;
    if (candidate.length <= chunkSize) {
      current = candidate;
      continue;
    }

    if (current) {
      chunks.push(current.trim());
    }

    if (paragraph.length <= chunkSize) {
      current = paragraph;
      continue;
    }

    for (let index = 0; index < paragraph.length; index += chunkSize - overlap) {
      chunks.push(paragraph.slice(index, index + chunkSize).trim());
    }
    current = '';
  }

  if (current) {
    chunks.push(current.trim());
  }

  return chunks.filter(Boolean);
}

export async function ingestMarkdownFile(rootDir, markdownPath, options = {}) {
  const absolutePath = path.resolve(rootDir, markdownPath);
  const content = await fs.readFile(absolutePath, 'utf8');
  const chunks = chunkText(content, options.chunkSize || 1200, options.chunkOverlap || 150);
  return chunks.map((text, index) => ({
    id: `${path.basename(absolutePath)}-${index + 1}`,
    type: options.type || 'markdown-chunk',
    source: options.source || markdownPath,
    text,
    tags: [...(options.tags || []), 'markdown', path.extname(absolutePath).slice(1) || 'text']
  }));
}
