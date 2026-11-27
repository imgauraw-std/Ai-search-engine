import { useState } from 'react'
import { compareApi } from '../services/api'
import AnswerCard from '../components/AnswerCard'

export default function CompareMode() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const run = async (e) => {
    e.preventDefault()
    if (!a.trim() || !b.trim()) return
    setLoading(true)
    setError('')
    setResult(null)
    try {
      setResult(await compareApi({ a: a.trim(), b: b.trim() }))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <h2>Compare Mode</h2>
      <p className="muted">Compare two topics side by side in a table.</p>
      <form className="compare-form" onSubmit={run}>
        <input className="text-input" value={a} onChange={(e) => setA(e.target.value)} placeholder="Topic A (e.g. TCP)" maxLength={100} />
        <span className="muted">vs</span>
        <input className="text-input" value={b} onChange={(e) => setB(e.target.value)} placeholder="Topic B (e.g. UDP)" maxLength={100} />
        <button className="primary-btn" type="submit" disabled={loading || !a.trim() || !b.trim()}>
          {loading ? 'Comparing...' : 'Compare'}
        </button>
      </form>
      {error && <div className="error-box top-gap">{error}</div>}
      {result && <div className="top-gap"><AnswerCard answer={result.answer} showExplain={false} /></div>}
    </div>
  )
}