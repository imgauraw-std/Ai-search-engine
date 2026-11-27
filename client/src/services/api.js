// All backend communication lives in this one file.
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'

// TEMPORARY: while true, no backend is called. We set this to false in Phase 4.
const USE_STUB = true

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

async function post(path, body) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`)
  return data
}

/*
  Shape every search response must follow (the backend will match this):
  {
    answer: string (markdown),
    webSources: [{ id, title, url, snippet }],
    docSources: [{ id, filename, page, snippet }],
    relatedQuestions: [string]
  }
*/
export async function searchApi({ query, mode, style = 'normal', history = [] }) {
  if (!USE_STUB) return post('/api/search', { query, mode, style, history })

  await wait(1000)
  return {
    answer: `**UI test only, not a real answer.**\n\nYou asked: "${query}" in **${mode}** mode (style: ${style}).\n\nIn Phase 4 this text will be written by Claude from real sources.`,
    webSources:
      mode === 'kb'
        ? []
        : [{ id: 1, title: 'Placeholder web source (UI test)', url: 'https://example.com', snippet: 'Real Tavily results will appear here in Phase 5.' }],
    docSources:
      mode === 'web'
        ? []
        : [{ id: 2, filename: 'placeholder.pdf', page: 1, snippet: 'Real PDF chunks will appear here in Phase 6.' }],
    relatedQuestions: ['Placeholder related question one', 'Placeholder related question two'],
  }
}

export async function studyApi({ topic }) {
  if (!USE_STUB) return post('/api/study', { topic })
  await wait(1000)
  return {
    answer: `**UI test only.**\n\n## Study notes: ${topic}\n\n- Definition (placeholder)\n- Key point one\n- Key point two\n\n| Term | Meaning |\n|---|---|\n| A | Placeholder |\n| B | Placeholder |`,
  }
}

export async function compareApi({ a, b }) {
  if (!USE_STUB) return post('/api/compare', { a, b })
  await wait(1000)
  return {
    answer: `**UI test only.**\n\n| Feature | ${a} | ${b} |\n|---|---|---|\n| Point 1 | Placeholder | Placeholder |\n| Point 2 | Placeholder | Placeholder |`,
  }
}