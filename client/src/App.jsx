import { useState } from 'react'
import { Menu } from 'lucide-react'
import useTheme from './hooks/useTheme'
import useHistory from './hooks/useHistory'
import Sidebar from './components/Sidebar'
import Logo from './components/Logo'
import Home from './pages/Home'
import Results from './pages/Results'
import StudyMode from './pages/StudyMode'
import CompareMode from './pages/CompareMode'
import Documents from './pages/Documents'
import Settings from './pages/Settings'

export default function App() {
  const { theme, toggle } = useTheme()
  const { history, addItem, removeItem, clearAll } = useHistory()
  const [view, setView] = useState('home')
  const [mode, setMode] = useState(() => localStorage.getItem('nexora-default-mode') || 'web')
  const [session, setSession] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const navigate = (v) => {
    setView(v)
    setMenuOpen(false)
  }

  const startSearch = (query, m = mode) => {
    addItem(query, m)
    setMode(m)
    setSession({ key: Date.now(), query, mode: m })
    navigate('results')
  }

  const setDefaultMode = (m) => {
    setMode(m)
    localStorage.setItem('nexora-default-mode', m)
  }

  return (
    <div className="app">
      <Sidebar
        view={view}
        onNavigate={navigate}
        onNewSearch={() => navigate('home')}
        history={history}
        onSelectHistory={(h) => startSearch(h.query, h.mode)}
        onRemoveHistory={removeItem}
        theme={theme}
        onToggleTheme={toggle}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <div className="main">
        <header className="topbar">
          <button className="icon-btn" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
          <Logo size={26} />
        </header>

        <main className="content">
          {view === 'home' && <Home mode={mode} onModeChange={setMode} onSearch={startSearch} history={history} />}

          {/* Kept mounted (just hidden) so your conversation survives visiting other pages */}
          {session && (
            <div style={{ display: view === 'results' ? 'block' : 'none' }}>
              <Results key={session.key} session={session} onAddHistory={addItem} />
            </div>
          )}

          {view === 'study' && <StudyMode />}
          {view === 'compare' && <CompareMode />}
          {view === 'documents' && <Documents />}
          {view === 'settings' && (
            <Settings
              theme={theme}
              onToggleTheme={toggle}
              defaultMode={mode}
              onDefaultModeChange={setDefaultMode}
              historyCount={history.length}
              onClearHistory={clearAll}
            />
          )}
        </main>
      </div>
    </div>
  )
}