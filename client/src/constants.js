import { Globe, FileText, Layers } from 'lucide-react'

export const MODES = [
  { id: 'web', label: 'Web Search', icon: Globe, desc: 'Search the internet' },
  { id: 'kb', label: 'Knowledge Base', icon: FileText, desc: 'Search your uploaded PDFs' },
  { id: 'hybrid', label: 'Hybrid', icon: Layers, desc: 'Web + your PDFs together' },
]

export const SUGGESTIONS = [
  'How does retrieval-augmented generation work?',
  'Latest breakthroughs in renewable energy',
  'Difference between TCP and UDP',
  'How do vaccines train the immune system?',
]