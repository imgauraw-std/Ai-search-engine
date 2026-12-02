import { Globe, FileText } from "lucide-react";

export function WebSourceCard({ source }) {
  let host = "";

  try {
    host = new URL(source.url).hostname.replace("www.", "");
  } catch {
    /* ignore bad URLs */
  }

  const safeUrl = /^https?:\/\//.test(source.url) ? source.url : "#";

  return (
    <a
      className="source-card"
      href={safeUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="source-meta">
        <span className="source-num">{source.id}</span>
        <Globe size={14} />
        <span>{host}</span>
      </div>

      <div className="source-title">{source.title}</div>

      <div className="source-snippet">{source.snippet || source.content}</div>
    </a>
  );
}

export function DocSourceCard({ source }) {
  return (
    <div className="source-card doc">
      <div className="source-meta">
        <span className="source-num">{source.id}</span>
        <FileText size={14} />
        <span>
          {source.filename}
          {source.page ? ` · Page ${source.page}` : ""}
        </span>
      </div>

      <div className="source-snippet">{source.snippet}</div>
    </div>
  );
}
