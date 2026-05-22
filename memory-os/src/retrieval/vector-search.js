import { embedText } from '../embeddings/local-embeddings.js';

function cosineSimilarity(left, right) {
  let dot = 0;
  let leftLength = 0;
  let rightLength = 0;

  for (let index = 0; index < left.length; index += 1) {
    const leftValue = left[index] || 0;
    const rightValue = right[index] || 0;
    dot += leftValue * rightValue;
    leftLength += leftValue * leftValue;
    rightLength += rightValue * rightValue;
  }

  if (!leftLength || !rightLength) {
    return 0;
  }

  return dot / Math.sqrt(leftLength * rightLength);
}

export function vectorSearch(entries, query, options = {}) {
  const queryVector = embedText(query);

  return entries
    .map((entry) => {
      const vector = entry.vector || embedText([entry.id, entry.type, entry.source, entry.tags?.join(' '), entry.text].filter(Boolean).join(' '));
      const similarity = cosineSimilarity(queryVector, vector);
      return { ...entry, vectorScore: similarity };
    })
    .filter((entry) => entry.vectorScore > 0)
    .sort((left, right) => right.vectorScore - left.vectorScore)
    .slice(0, options.limit || 8);
}
