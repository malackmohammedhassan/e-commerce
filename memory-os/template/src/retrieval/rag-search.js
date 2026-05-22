// Enhanced RAG (Retrieval Augmented Generation) Search
// Optimized for large context handling, fast retrieval, and relevance ranking

function tokenize(text, minLength = 2) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-_./]/g, ' ')
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((t) => t.length >= minLength);
}

function calculateBM25(queryTokens, entryTokens, avgDocLength, k1 = 1.5, b = 0.75) {
  const tf = new Map();
  for (const token of entryTokens) {
    tf.set(token, (tf.get(token) || 0) + 1);
  }

  const docLength = entryTokens.length;
  const idf = new Map();

  for (const token of queryTokens) {
    if (!idf.has(token)) {
      const docsWithToken = 1 + Math.log(1 + Math.max(1, entryTokens.filter((t) => t === token).length));
      idf.set(token, docsWithToken);
    }
  }

  let score = 0;
  for (const token of queryTokens) {
    const tokenTf = tf.get(token) || 0;
    if (tokenTf > 0) {
      const idfValue = idf.get(token) || 0;
      const bm25Score = (idfValue * tokenTf * (k1 + 1)) / (tokenTf + k1 * (1 - b + b * (docLength / avgDocLength)));
      score += bm25Score;
    }
  }

  return score;
}

function calculateRelevanceScore(entry, query, queryTokens) {
  const entryText = [entry.id, entry.type, entry.source, entry.tags?.join(' '), entry.summary, entry.text]
    .filter(Boolean)
    .join(' ');
  
  const entryTokens = tokenize(entryText);
  const avgLength = 200;
  
  const bm25Score = calculateBM25(queryTokens, entryTokens, avgLength);
  
  // Boost recent entries
  const ageMs = Date.now() - new Date(entry.updatedAt || entry.createdAt || Date.now()).getTime();
  const ageHours = Math.max(ageMs / 3600000, 0.001);
  const recencyBoost = Math.max(0.5, 3 / (1 + Math.log10(ageHours + 1)));
  
  // Quality and source boost
  const qualityWeight = Math.max(0.5, Number(entry.quality || 1));
  const sourceWeight = entry.source === 'manual' ? 1.2 : entry.source === 'markdown-chunk' ? 1.1 : 1.0;
  
  return (bm25Score * recencyBoost * qualityWeight * sourceWeight) + (queryTokens.length * 0.1);
}

export function ragSearch(entries, query, options = {}) {
  const queryTokens = tokenize(query);
  if (!queryTokens.length) {
    return [];
  }

  const limit = options.limit || 12;
  const minScore = options.minScore || 0.1;

  const scored = entries
    .map((entry) => ({
      ...entry,
      ragScore: calculateRelevanceScore(entry, query, queryTokens),
      relevance: queryTokens.filter((t) => (entry.text || '').toLowerCase().includes(t)).length / queryTokens.length
    }))
    .filter((entry) => entry.ragScore >= minScore)
    .sort((a, b) => b.ragScore - a.ragScore || b.relevance - a.relevance)
    .slice(0, limit);

  return scored;
}

// Enhanced search combining multiple strategies
export function enhancedSearch(entries, query, options = {}) {
  const queryTokens = tokenize(query);
  
  const ragResults = ragSearch(entries, query, options);
  
  // Apply deduplication and re-ranking
  const seen = new Set();
  const results = [];
  
  for (const result of ragResults) {
    if (!seen.has(result.id)) {
      seen.add(result.id);
      results.push(result);
    }
  }

  return results;
}
