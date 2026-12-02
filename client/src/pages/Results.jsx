import { useEffect, useRef, useState } from 'react'
import { searchApi } from '../services/api'
import SearchBar from '../components/SearchBar'
import ModeSelector from '../components/ModeSelector'
import AnswerCard from '../components/AnswerCard'
import { WebSourceCard, DocSourceCard } from '../components/SourceCard'
import RelatedQuestions from '../components/RelatedQuestions'

function Skeleton() {
  return (
    <div className="card skeleton">
      <div className="line" style={{ width: '90%' }} />
      <div className="line" style={{ width: '75%' }} />
      <div className="line" style={{ width: '60%' }} />
    </div>
  )
}

export default function Results({ session, onAddHistory }) {
  const [turns, setTurns] = useState([])
  const [mode, setMode] = useState(session.mode)
  const startedKey = useRef(null)
  const bottomRef = useRef(null)

  const update = (id, patch) => setTurns((t) => t.map((x) => (x.id === id ? { ...x, ...patch } : x)))

  const runQuery = async (query) => {
    const id = Date.now() + Math.random()
    const past = turns.filter((t) => t.result).map((t) => ({ query: t.query, answer: t.result.answer }))
    setTurns((t) => [...t, { id, query, loading: true }])
    try {
      const result = await searchApi({ query, mode, history: past })
      update(id, { loading: false, result })
    } catch (e) {
      update(id, { loading: false, error: e.message })
    }
  }

  // Run the first query once per new search session.
  // The ref guard stops React StrictMode (dev only) from firing it twice.
  useEffect(() => {
    if (startedKey.current === session.key) return
    startedKey.current = session.key
    runQuery(session.query)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.key])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [turns.length])

  const followUp = (q) => {
    onAddHistory(q, mode)
    runQuery(q)
  }

  const explainSimply = async (turn) => {
    update(turn.id, { explaining: true })
    try {
      const result = await searchApi({ query: turn.query, mode, style: 'eli5' })
      update(turn.id, { result, explaining: false })
    } catch (e) {
      update(turn.id, { explaining: false })
      alert(e.message)
    }
  }

  return (
    <div>
      {turns.map((turn) => (
        <section className="turn" key={turn.id}>
          <h2 className="turn-query">{turn.query}</h2>

          {turn.loading && <Skeleton />}
          {turn.error && <div className="error-box">{turn.error}</div>}

          {turn.result && (
            <>
              <AnswerCard
                answer={turn.result.answer}
                onExplain={() => explainSimply(turn)}
                explaining={turn.explaining}
              />

              {turn.result.webSources?.length > 0 && (
                <>
                  <div className="section-label top-gap">Web sources</div>
                  <div className="sources-grid">
                    {turn.result.webSources.map((s) => (
                      <WebSourceCard key={s.id} source={s} />
                    ))}
                  </div>
                </>
              )}

              {turn.result.docSources?.length > 0 && (
                <>
                  <div className="section-label top-gap">Document sources</div>
                  <div className="sources-grid">
                    {turn.result.docSources.map((s) => (
                      <DocSourceCard key={s.id} source={s} />
                    ))}
                  </div>
                </>
              )}

              <RelatedQuestions questions={turn.result.relatedQuestions} onPick={followUp} />
            </>
          )}
        </section>
      ))}
      <div ref={bottomRef} />

      <div className="followup">
        <ModeSelector mode={mode} onChange={setMode} />
        <SearchBar onSubmit={followUp} placeholder="Ask a follow-up..." />
      </div>
    </div>
  )
}