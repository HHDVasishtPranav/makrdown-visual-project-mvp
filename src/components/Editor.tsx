import CodeMirror from '@uiw/react-codemirror'
import { markdown } from '@codemirror/lang-markdown'

interface EditorProps {
    text: string
    onTextChange: (value: string) => void
}

export default function Editor({ text, onTextChange }: EditorProps) {
    return (
        <div className="editor-panel">
            <label htmlFor="markdown-editor">Markdown Editor</label>
            <CodeMirror
                id="markdown-editor"
                value={text}
                height="100%"
                extensions={[markdown()]}
                onChange={(value) => onTextChange(value)}
                theme="light"
            />
        </div>
    )
}
