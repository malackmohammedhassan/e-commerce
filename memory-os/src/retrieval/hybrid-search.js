import { lexicalSearch } from './lexical-search.js';
import { rerankEntries } from './reranking.js';
import { vectorSearch } from './vector-search.js';

export function hybridSearch(entries, query, options = {}) {
  const lexical = lexicalSearch(entries, query, options);
  const vector = vectorSearch(entries, query, options);
  const combined = new Map();

  for (const entry of [...lexical, ...vector]) {
    const current = combined.get(entry.id) || { ...entry };
    combined.set(entry.id, {
      ...current,
      ...entry,
      lexicalScore: Math.max(current.lexicalScore || 0, entry.lexicalScore || 0),
      vectorScore: Math.max(current.vectorScore || 0, entry.vectorScore || 0)
    });
  }

  return rerankEntries(Array.from(combined.values()), options);
}
