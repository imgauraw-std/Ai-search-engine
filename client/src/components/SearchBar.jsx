import { useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function SearchBar({ onSubmit, placeholder = 'Ask anything...', autoFocus = false, disabled = false }) {
  const [value, setValue] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const q = value.trim()
    if (!q || disabled) return
    onSubmit(q)
    setValue('')
  }

  return (
    <form className="searchbar" onSubmit={submit}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        maxLength={500}
        aria-label="Search"
      />
      <button type="submit" className="send-btn" disabled={!value.trim() || disabled} aria-label="Search">
        <ArrowUp size={18} />
      </button>
    </form>
  )
}