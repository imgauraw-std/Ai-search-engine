import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Copy, Check, Lightbulb } from 'lucide-react'

export default function AnswerCard({ answer, onExplain, explaining = false, showExplain = true }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(answer)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      alert('Could not copy. Please copy manually.')
    }
  }

  return (
    <div className="card">
      <div className="answer-body">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{answer}</ReactMarkdown>
      </div>
      <div className="answer-actions">
        <button className="chip-btn" onClick={copy}>
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? 'Copied' : 'Copy answer'}
        </button>
        {showExplain && (
          <button className="chip-btn" onClick={onExplain} disabled={explaining}>
            <Lightbulb size={15} />
            {explaining ? 'Simplifying...' : 'Explain simply'}
          </button>
        )}
      </div>
    </div>
  )
}