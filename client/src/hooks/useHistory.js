import { useEffect, useState } from 'react'

const KEY = 'nexora-history'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

export default function useHistory() {
  const [history, setHistory] = useState(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(history))
  }, [history])

  const addItem = (query, mode) =>
    setHistory((h) =>
      [{ id: Date.now(), query, mode, time: new Date().toISOString() }, ...h.filter((i) => i.query !== query)].slice(0, 50)
    )
  const removeItem = (id) => setHistory((h) => h.filter((i) => i.id !== id))
  const clearAll = () => setHistory([])

  return { history, addItem, removeItem, clearAll }
}