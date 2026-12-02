import {
  Plus,
  BookOpen,
  Scale,
  FolderOpen,
  Settings,
  Sun,
  Moon,
  Trash2,
  X,
  LogOut,
} from "lucide-react";

import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";

const NAV = [
  { id: "study", label: "Study Mode", icon: BookOpen },
  { id: "compare", label: "Compare Mode", icon: Scale },
  { id: "documents", label: "Uploaded Documents", icon: FolderOpen },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar({
  view,
  onNavigate,
  onNewSearch,
  history,
  onSelectHistory,
  onRemoveHistory,
  theme,
  onToggleTheme,
  open,
  onClose,
}) {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      {open && <div className="backdrop" onClick={onClose} />}

      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-top">
          <Logo />

          <button
            className="icon-btn mobile-only"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <button className="new-search" onClick={onNewSearch}>
          <Plus size={16} />
          New Search
        </button>

        <nav>
          {NAV.map((n) => {
            const Icon = n.icon;

            return (
              <button
                key={n.id}
                className={`nav-item ${view === n.id ? "active" : ""}`}
                onClick={() => onNavigate(n.id)}
              >
                <Icon size={16} />
                {n.label}
              </button>
            );
          })}
        </nav>

        <div className="history">
          <div className="section-label">Search History</div>

          {history.length === 0 && (
            <p className="muted small">No searches yet</p>
          )}

          {history.slice(0, 12).map((h) => (
            <div className="history-item" key={h.id}>
              <button
                className="history-q"
                onClick={() => onSelectHistory(h)}
                title={h.query}
              >
                {h.query}
              </button>

              <button
                className="icon-btn"
                onClick={() => onRemoveHistory(h.id)}
                aria-label="Delete from history"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>

        <button className="theme-toggle" onClick={onToggleTheme}>
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>

        <button className="nav-item" onClick={handleLogout}>
          <LogOut size={16} />
          Logout
        </button>
      </aside>
    </>
  );
}
