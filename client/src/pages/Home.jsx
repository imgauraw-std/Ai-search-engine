import { History } from 'lucide-react'
import Logo from '../components/Logo'
import SearchBar from '../components/SearchBar'
import ModeSelector from '../components/ModeSelector'
import { SUGGESTIONS } from '../constants'

export default function Home({ mode, onModeChange, onSearch, history }) {
  return (
    <div className="home">
      <Logo size={52} />
      <h1>What would you like to discover today?</h1>
      <SearchBar onSubmit={onSearch} autoFocus placeholder="Ask anything..." />
      <ModeSelector mode={mode} onChange={onModeChange} />

      <div className="suggestions">
        {SUGGESTIONS.map((s) => (
          <button key={s} className="suggestion" onClick={() => onSearch(s)}>
            {s}
          </button>
        ))}
      </div>

      {history.length > 0 && (
        <div className="recent">
          <div className="section-label">
            <History size={14} /> Recent
          </div>
          {history.slice(0, 4).map((h) => (
            <button key={h.id} className="recent-item" onClick={() => onSearch(h.query)}>
              {h.query}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}