import {
  History,
  Search,
  BookOpen,
  GitCompareArrows,
  FileText,
  ArrowUpRight,
} from "lucide-react";

import Logo from "../components/Logo";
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
  const quickActions = [
    {
      title: "Web Search",
      description: "Explore the web with AI",
      icon: Search,
      mode: "web",
    },
    {
      title: "Study Mode",
      description: "Learn concepts in depth",
      icon: BookOpen,
      view: "study",
    },
    {
      title: "Compare",
      description: "Compare topics side by side",
      icon: GitCompareArrows,
      view: "compare",
    },
    {
      title: "Documents",
      description: "Ask questions from files",
      icon: FileText,
      view: "documents",
    },
  ];

  // Dashboard activity statistics
  const stats = [
    {
      label: "Total Searches",
      value: history.length,
      icon: Search,
    },
    {
      label: "Study Sessions",
      value: history.filter((item) => item.mode === "study").length,
      icon: BookOpen,
    },
    {
      label: "Comparisons",
      value: history.filter((item) => item.mode === "compare").length,
      icon: GitCompareArrows,
    },
    {
      label: "Document Queries",
      value: history.filter((item) => item.mode === "documents").length,
      icon: FileText,
    },
  ];

  return (
    <div className="home dashboard-home">
      {/* Dashboard Hero */}
      <div className="dashboard-hero">
        <Logo size={48} />

        <div className="dashboard-heading">
          <h1>What would you like to discover today?</h1>
          <p>Your AI-powered space to search, learn and explore.</p>
        </div>

        <div className="dashboard-search">
          <SearchBar
            onSubmit={onSearch}
            autoFocus
            placeholder="Ask anything..."
          />

          <ModeSelector mode={mode} onChange={onModeChange} />
        </div>
      </div>

      {/* Activity Overview */}
      <section className="dashboard-section dashboard-stats">
        <div className="dashboard-section-heading">
          <h2>Your Activity</h2>
          <span>Overview of your searches</span>
        </div>

        <div className="stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="stat-card" key={stat.label}>
                <div className="stat-icon">
                  <Icon size={20} />
                </div>

                <div className="stat-info">
                  <span className="stat-label">{stat.label}</span>
                  <h3>{stat.value}</h3>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Explore Nexora */}
      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <h2>Explore Nexora</h2>
          <span>Choose your workflow</span>
        </div>

        <div className="quick-actions">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <button
                key={action.title}
                className="quick-action-card"
                onClick={() => {
                  if (action.mode) {
                    onModeChange(action.mode);
                  } else if (action.view) {
                    onNavigate(action.view);
                  }
                }}
              >
                <div className="quick-action-icon">
                  <Icon size={20} />
                </div>

                <div className="quick-action-text">
                  <h3>{action.title}</h3>
                  <p>{action.description}</p>
                </div>

                <ArrowUpRight size={16} className="quick-action-arrow" />
              </button>
            );
          })}
        </div>
      </section>

      {/* Try Asking */}
      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <h2>Try asking</h2>
          <span>Ideas to get started</span>
        </div>

        <div className="suggestions">
          {SUGGESTIONS.map((s) => (
            <button key={s} className="suggestion" onClick={() => onSearch(s)}>
              {s}
            </button>
          ))}
        </div>
      </section>

      {/* Recent Searches */}
      {history.length > 0 && (
        <section className="dashboard-section dashboard-recent">
          <div className="dashboard-section-heading">
            <h2>
              <History size={17} />
              Recent searches
            </h2>

            <span>Your search activity</span>
          </div>

          <div className="recent">
            {history.slice(0, 4).map((h) => (
              <button
                key={h.id}
                className="recent-item"
                onClick={() => onSearch(h.query, h.mode)}
              >
                <Search size={15} />

                <span>{h.query}</span>

                <ArrowUpRight size={15} />
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
