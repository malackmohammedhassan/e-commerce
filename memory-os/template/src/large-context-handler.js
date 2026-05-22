// Large Context Optimizer
// Efficiently handles large documents and contexts with smart summarization and chunking

export class LargeContextHandler {
  constructor(options = {}) {
    this.maxContextSize = options.maxContextSize || 32000; // tokens (rough estimate)
    this.chunkSize = options.chunkSize || 1000;
    this.summaryLength = options.summaryLength || 300;
  }

  estimateTokens(text) {
    // Rough estimate: 1 token ≈ 4 characters
    return Math.ceil(String(text).length / 4);
  }

  canFitContext(contexts) {
    let totalTokens = 0;
    for (const ctx of contexts) {
      totalTokens += this.estimateTokens(ctx.context || '');
      if (totalTokens > this.maxContextSize) {
        return false;
      }
    }
    return true;
  }

  prioritizeContexts(contexts) {
    // Sort by relevance score and recency
    return contexts.sort((a, b) => {
      const scoreA = (a.score || 0) + (a.recent ? 10 : 0);
      const scoreB = (b.score || 0) + (b.recent ? 10 : 0);
      return scoreB - scoreA;
    });
  }

  truncateContext(context, maxTokens) {
    const estimatedTokens = this.estimateTokens(context);
    if (estimatedTokens <= maxTokens) {
      return context;
    }

    // Truncate to approximate token count
    const maxChars = maxTokens * 4;
    const truncated = context.substring(0, maxChars);
    
    // Find last complete sentence
    const lastPeriod = truncated.lastIndexOf('.');
    if (lastPeriod > maxChars * 0.8) {
      return truncated.substring(0, lastPeriod + 1);
    }

    return truncated + '…';
  }

  buildOptimizedContext(results, options = {}) {
    const maxContextTokens = options.maxContextTokens || this.maxContextSize;
    const includeMetadata = options.includeMetadata !== false;

    let contextParts = [];
    let usedTokens = 0;

    // Add metadata if requested
    if (includeMetadata && options.metadata) {
      const metaBlock = this.formatMetadata(options.metadata);
      const metaTokens = this.estimateTokens(metaBlock);
      if (metaTokens < maxContextTokens * 0.1) {
        contextParts.push(metaBlock);
        usedTokens += metaTokens;
      }
    }

    // Add results in priority order
    for (const result of results) {
      const resultBlock = this.formatResult(result);
      const resultTokens = this.estimateTokens(resultBlock);

      if (usedTokens + resultTokens > maxContextTokens * 0.9) {
        // Truncate to fit remaining space
        const remainingTokens = Math.max(500, maxContextTokens - usedTokens);
        contextParts.push(this.truncateContext(resultBlock, remainingTokens));
        break;
      }

      contextParts.push(resultBlock);
      usedTokens += resultTokens;
    }

    return {
      context: contextParts.join('\n\n'),
      usedTokens,
      maxTokens: maxContextTokens,
      utilization: Math.round((usedTokens / maxContextTokens) * 100)
    };
  }

  formatResult(result) {
    const title = `### ${result.index || 0}. ${result.type} :: ${result.id}`;
    const meta = [
      result.source ? `**Source:** ${result.source}` : null,
      result.tags?.length ? `**Tags:** ${result.tags.join(', ')}` : null,
      result.score !== undefined ? `**Relevance:** ${(result.score * 100).toFixed(1)}%` : null
    ]
      .filter(Boolean)
      .join(' | ');

    const content = result.summary || result.text?.substring(0, 500);
    return [title, meta ? `${meta}` : null, content].filter(Boolean).join('\n');
  }

  formatMetadata(metadata = {}) {
    const lines = ['## Context Metadata'];
    
    if (metadata.query) {
      lines.push(`**Query:** ${metadata.query}`);
    }
    if (metadata.mode) {
      lines.push(`**Mode:** ${metadata.mode}`);
    }
    if (metadata.timestamp) {
      lines.push(`**Generated:** ${new Date(metadata.timestamp).toISOString()}`);
    }
    if (metadata.resultCount !== undefined) {
      lines.push(`**Results:** ${metadata.resultCount} relevant entries found`);
    }

    return lines.join('\n');
  }

  analyzeContextUtilization(contextSize, maxSize = this.maxContextSize) {
    const utilization = Math.round((contextSize / maxSize) * 100);
    return {
      size: contextSize,
      maxSize,
      utilization,
      status: utilization > 90 ? 'critical' : utilization > 75 ? 'high' : 'optimal'
    };
  }

  createContextSummary(results, maxEntries = 5) {
    const topResults = results.slice(0, maxEntries);
    const lines = ['## Quick Summary', ''];

    for (const result of topResults) {
      const summary = result.summary || result.text.substring(0, 200).split('.')[0] + '.';
      lines.push(`- **${result.type}** (${result.id}): ${summary}`);
    }

    return lines.join('\n');
  }
}
