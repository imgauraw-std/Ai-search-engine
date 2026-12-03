import { ArrowUpRight } from "lucide-react";

import { SeekMark } from "../components/Logo";
import SearchBar from "../components/SearchBar";
import ModeSelector from "../components/ModeSelector";
import { SUGGESTIONS } from "../constants";

export default function Home({
  mode,
  onModeChange,
  onSearch,
  history,
  onNavigate,
}) {
  return (
    <div className="home minimal-home">
      <div className="minimal-hero">
        <div className="minimal-brand-badge">
          <SeekMark size={44} />
        </div>

        <div className="minimal-heading">
          <h1>
            Seek <span className="minimal-heading-sub">with us</span>
          </h1>
          <p>
            A quiet space to search the web, study ideas, and question your
            documents.
          </p>
        </div>

        <div className="minimal-search-wrap">
          <SearchBar
            onSubmit={onSearch}
            history={history}
            placeholder="Ask anything..."
          />

          <ModeSelector mode={mode} onChange={onModeChange} />
        </div>
      </div>

      <div className="minimal-suggestions" aria-label="Suggested queries">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            className="minimal-suggestion"
            onClick={() => onSearch(s)}
          >
            <span>{s}</span>
            <ArrowUpRight size={14} />
          </button>
        ))}
      </div>

      <div className="minimal-quick-links">
        <button onClick={() => onNavigate("study")}>Study Mode</button>
        <span aria-hidden="true">·</span>
        <button onClick={() => onNavigate("compare")}>Compare</button>
        <span aria-hidden="true">·</span>
        <button onClick={() => onNavigate("documents")}>Documents</button>
      </div>
    </div>
  );
}
