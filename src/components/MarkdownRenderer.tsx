import { marked } from 'marked'
import DOMPurify from 'dompurify'

interface MarkdownRendererProps {
    text: string
}

export default function MarkdownRenderer({ text }: MarkdownRendererProps) {
    const html = marked.parse(text) as string
    const sanitizedHtml = DOMPurify.sanitize(html) as string

    return (
        <div className="preview-panel">
            <h2>Preview</h2>
            <div
                className="preview-content"
                dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
            />
        </div>
    )
}
