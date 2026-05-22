export function getModeCapabilities(mode) {
  if (mode === 'advanced') {
    return { lexical: true, vector: true, episodes: true, graph: true };
  }

  if (mode === 'hybrid') {
    return { lexical: true, vector: true, episodes: false, graph: false };
  }

  return { lexical: true, vector: false, episodes: false, graph: false };
}
