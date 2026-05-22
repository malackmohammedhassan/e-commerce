import { createHash } from 'node:crypto';

const DIMENSION = 256;

const SYNONYMS = new Map([
  ['architecture', ['structure', 'system', 'design']],
  ['design', ['layout', 'structure', 'composition']],
  ['motion', ['animation', 'movement', 'transition']],
  ['animation', ['motion', 'movement', 'timing']],
  ['environment', ['scene', 'world', 'space']],
  ['memory', ['recall', 'context', 'retention']],
  ['recall', ['memory', 'retrieval', 'context']],
  ['workflow', ['process', 'flow', 'sequence']],
  ['agent', ['assistant', 'workflow', 'automation']],
  ['vector', ['embedding', 'semantic', 'similarity']],
  ['semantic', ['meaning', 'embedding', 'vector']],
  ['episode', ['event', 'moment', 'continuity']],
  ['graph', ['relationship', 'link', 'network']],
  ['project', ['repo', 'system', 'workspace']]
]);

function tokenize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-_]/g, ' ')
    .split(/\s+/)
    .map((token) => token.trim())
    .filter(Boolean)
    .filter((token) => token.length > 1);
}

function hashFeature(feature) {
  const hash = createHash('sha1').update(feature).digest();
  return hash.readUInt32BE(0);
}

function normalize(vector) {
  let sum = 0;
  for (const value of vector) {
    sum += value * value;
  }
  const magnitude = Math.sqrt(sum);
  if (!magnitude) {
    return vector;
  }
  return vector.map((value) => value / magnitude);
}

export function embedText(text) {
  const vector = new Array(DIMENSION).fill(0);
  const tokens = tokenize(text);

  for (const token of tokens) {
    const features = [token, ...(SYNONYMS.get(token) || [])];
    if (token.length >= 4) {
      for (let index = 0; index <= token.length - 3; index += 1) {
        features.push(token.slice(index, index + 3));
      }
    }

    for (const feature of features) {
      const hash = hashFeature(feature);
      const position = hash % DIMENSION;
      const sign = hash % 2 === 0 ? 1 : -1;
      const weight = 1 + Math.min(feature.length / 6, 2);
      vector[position] += sign * weight;
    }
  }

  return normalize(vector);
}
