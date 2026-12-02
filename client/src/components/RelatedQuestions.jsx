import { CornerDownRight } from 'lucide-react'

export default function RelatedQuestions({ questions, onPick }) {
  if (!questions || questions.length === 0) return null
  return (
    <div className="related">
      <h4>Related questions</h4>
      {questions.map((q) => (
        <button key={q} className="related-item" onClick={() => onPick(q)}>
          <CornerDownRight size={15} />
          {q}
        </button>
      ))}
    </div>
  )
}