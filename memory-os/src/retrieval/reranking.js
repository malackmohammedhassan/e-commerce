export function rerankEntries(entries, options = {}) {
  return entries
    .map((entry) => {
      const lexical = Number(entry.lexicalScore || 0);
      const vector = Number(entry.vectorScore || 0);
      const episode = Number(entry.episodeScore || 0);
      const quality = Number(entry.quality || 1);
      const score = ((lexical * 0.45) + (vector * 0.45) + (episode * 0.1)) * quality;
      return { ...entry, score };
    })
    .sort((left, right) => right.score - left.score)
    .slice(0, options.limit || 8);
}
