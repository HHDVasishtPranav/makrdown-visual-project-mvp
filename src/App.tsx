import { useMemo, useState } from 'react'
import Editor from './components/Editor'
import MarkdownRenderer from './components/MarkdownRenderer'
import GraphRenderer from './components/GraphRenderer'
import { parseMarkdown } from './parser/parseMarkdown'
import { parseGraph } from './parser/parseGraph'

const initialText = `# Hello

This is a live Markdown editor with graph blocks.

\`\`\`graph
node(A):Start
((B, Database))
A -> B
((C, Decision?))
B -> C
\`\`\`

More markdown below.
`

function App() {
  const [text, setText] = useState(initialText)
  const segments = useMemo(() => parseMarkdown(text), [text])

  return (
    <div className="app-shell">
      <Editor text={text} onTextChange={setText} />
      <div className="render-panel">
        {segments.map((segment, index) =>
          segment.type === 'markdown' ? (
            <MarkdownRenderer key={`md-${index}`} text={segment.content} />
          ) : (
            <GraphRenderer key={`graph-${index}`} graph={parseGraph(segment.content)} />
          ),
        )}
      </div>
    </div>
  )
}

export default App
