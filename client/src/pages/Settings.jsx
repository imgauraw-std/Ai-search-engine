import ModeSelector from '../components/ModeSelector'

export default function Settings({ theme, onToggleTheme, defaultMode, onDefaultModeChange, historyCount, onClearHistory }) {
  const clear = () => {
    if (window.confirm('Delete all search history?')) onClearHistory()
  }

  return (
    <div className="page">
      <h2>Settings</h2>

      <div className="setting-row">
        <div>
          <strong>Theme</strong>
          <p className="muted small">Currently {theme} mode</p>
        </div>
        <button className="chip-btn" onClick={onToggleTheme}>Switch to {theme === 'dark' ? 'light' : 'dark'}</button>
      </div>

      <div className="setting-row">
        <div>
          <strong>Default search mode</strong>
          <p className="muted small">Used when you open NEXORA AI</p>
        </div>
        <ModeSelector mode={defaultMode} onChange={onDefaultModeChange} />
      </div>

      <div className="setting-row">
        <div>
          <strong>Search history</strong>
          <p className="muted small">{historyCount} saved in this browser</p>
        </div>
        <button className="chip-btn" onClick={clear} disabled={historyCount === 0}>Clear history</button>
      </div>
    </div>
  )
}