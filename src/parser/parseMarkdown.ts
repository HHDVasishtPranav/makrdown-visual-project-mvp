export interface MarkdownSegment {
  type: 'markdown' | 'graph'
  content: string
}

const GRAPH_FENCE = /```graph\s*([\s\S]*?)```/gi

export function parseMarkdown(input: string): MarkdownSegment[] {
  const segments: MarkdownSegment[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = GRAPH_FENCE.exec(input)) !== null) {
    const preceding = input.slice(lastIndex, match.index)
    if (preceding.trim().length > 0) {
      segments.push({ type: 'markdown', content: preceding })
    }

    segments.push({ type: 'graph', content: match[1].trim() })
    lastIndex = match.index + match[0].length
  }

  const trailing = input.slice(lastIndex)
  if (trailing.trim().length > 0) {
    segments.push({ type: 'markdown', content: trailing })
  }

  return segments
}
