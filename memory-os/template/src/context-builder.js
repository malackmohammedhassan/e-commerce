function normalizeStateText(value) {
  return String(value || '').trim();
}

function normalizeStateList(values = []) {
  if (!Array.isArray(values)) {
    return [];
  }

  return values.map((value) => String(value || '').trim()).filter(Boolean);
}

export function formatProjectState(projectState = {}) {
  const state = {
    current_focus: normalizeStateText(projectState.current_focus),
    last_completed: normalizeStateList(projectState.last_completed),
    next_tasks: normalizeStateList(projectState.next_tasks),
    important_decisions: normalizeStateList(projectState.important_decisions),
    last_session_summary: normalizeStateText(projectState.last_session_summary),
    updated_at: normalizeStateText(projectState.updated_at)
  };

  return [
    '### Active Project State',
    '',
    `Current focus: ${state.current_focus || '(none)'}`,
    '',
    'Last completed:',
    ...(state.last_completed.length ? state.last_completed.map((item) => `- ${item}`) : ['- none']),
    '',
    'Next tasks:',
    ...(state.next_tasks.length ? state.next_tasks.map((item) => `- ${item}`) : ['- none']),
    '',
    'Important decisions:',
    ...(state.important_decisions.length ? state.important_decisions.map((item) => `- ${item}`) : ['- none']),
    '',
    `Last session summary: ${state.last_session_summary || '(none)'}`,
    `Updated at: ${state.updated_at || '(never)'}`
  ].join('\n');
}

export function buildContextBlock(results, options = {}) {
  return results
    .map((entry, index) => {
      const title = `${index + 1}. ${entry.type} :: ${entry.id}`;
      const meta = [entry.source ? `source: ${entry.source}` : null, entry.tags?.length ? `tags: ${entry.tags.join(', ')}` : null, entry.score !== undefined ? `score: ${entry.score.toFixed(4)}` : null]
        .filter(Boolean)
        .join(' | ');
      return [title, meta, entry.summary || entry.text.trim()].filter(Boolean).join('\n');
    })
    .join('\n\n---\n\n');
}

function buildGraphBlock(graph) {
  if (!graph || !graph.nodes?.length) {
    return '';
  }

  const nodeLines = graph.nodes.slice(0, 6).map((node, index) => {
    const label = node.label || node.refId || node.id;
    const distance = node.distance !== undefined ? `distance: ${node.distance}` : null;
    return `${index + 1}. ${node.type} :: ${label}${distance ? ` | ${distance}` : ''}`;
  });

  const edgeLines = graph.edges?.slice(0, 6).map((edge, index) => `${index + 1}. ${edge.from} -> ${edge.to} (${edge.type})`) || [];

  return [
    '### Graph',
    '',
    ...nodeLines,
    ...(edgeLines.length ? ['', 'Edges:', ...edgeLines] : [])
  ].join('\n');
}

export function buildContextBundle({ query, results, episodes = [], graph = null, mode = 'local', limit = 8, projectState = null }) {
  const block = buildContextBlock(results.slice(0, limit));
  const episodeBlock = episodes.length
    ? episodes
        .slice(0, Math.min(3, episodes.length))
        .map((episode, index) => `${index + 1}. ${episode.title || episode.id}\n${episode.summary || ''}`.trim())
        .join('\n\n---\n\n')
    : '';
  const graphBlock = buildGraphBlock(graph);
  const projectStateBlock = formatProjectState(projectState || {});

  return {
    query,
    mode,
    resultCount: results.length,
    episodeCount: episodes.length,
    context: [projectStateBlock, block, episodeBlock ? `### Episodes\n\n${episodeBlock}` : '', graphBlock].filter(Boolean).join('\n\n'),
    results: results.slice(0, limit),
    episodes,
    graph,
    projectState: projectState || {}
  };
}
