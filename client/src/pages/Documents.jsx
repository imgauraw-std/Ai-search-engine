import { UploadCloud } from 'lucide-react'

export default function Documents() {
  return (
    <div className="page">
      <h2>Uploaded Documents</h2>
      <p className="muted">PDFs you upload here become your Knowledge Base.</p>
      <div className="dropzone">
        <UploadCloud size={32} />
        <p>PDF upload will be enabled in Phase 6, once the backend and ChromaDB are ready.</p>
      </div>
    </div>
  )
}