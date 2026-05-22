function tokenize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-_]/g, ' ')
    .split(/\s+/)
    .map((token) => token.trim())
    .filter(Boolean)
    .filter((token) => token.length > 1);
}

export function lexicalSearch(entries, query, options = {}) {
  const queryTokens = tokenize(query);
  const now = Date.now();

  return entries
    .map((entry) => {
      const entryTokens = tokenize([entry.id, entry.type, entry.source, entry.tags?.join(' '), entry.text].filter(Boolean).join(' '));
      const counts = new Map();
      for (const token of entryTokens) {
        counts.set(token, (counts.get(token) || 0) + 1);
      }

      let score = 0;
      for (const token of queryTokens) {
        const frequency = counts.get(token) || 0;
        if (frequency > 0) {
          score += 1 + Math.log(1 + frequency);
        }
      }

      const ageHours = Math.max((now - new Date(entry.updatedAt || entry.createdAt || now).getTime()) / 36e5, 0.001);
      const recencyWeight = 1 + Math.min(1, 24 / (ageHours + 24));
      const qualityWeight = Number(entry.quality || 1);
      return { ...entry, lexicalScore: score * recencyWeight * qualityWeight };
    })
    .filter((entry) => entry.lexicalScore > 0)
    .sort((left, right) => right.lexicalScore - left.lexicalScore)
    .slice(0, options.limit || 8);
}
