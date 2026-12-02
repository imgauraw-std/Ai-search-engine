import { MODES } from '../constants'

export default function ModeSelector({ mode, onChange }) {
  return (
    <div className="mode-selector" role="tablist">
      {MODES.map((m) => {
        const Icon = m.icon
        return (
          <button
            key={m.id}
            role="tab"
            aria-selected={mode === m.id}
            className={`mode-btn ${mode === m.id ? 'active' : ''}`}
            onClick={() => onChange(m.id)}
            title={m.desc}
          >
            <Icon size={16} />
            <span>{m.label}</span>
          </button>
        )
      })}
    </div>
  )
}