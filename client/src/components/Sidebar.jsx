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
  history = [],
  onSelectHistory,
  onRemoveHistory,
  theme,
  onToggleTheme,
  open,
  onClose,
}) {
  const { logout } = useAuth();

  // Logout user and close mobile sidebar
  const handleLogout = () => {
    logout();
    onClose?.();
  };

  // Navigate to another section
  const handleNavigate = (id) => {
    onNavigate(id);
    onClose?.();
  };

  // Start a new search
  const handleNewSearch = () => {
    onNewSearch();
    onClose?.();
  };

  // Select an item from search history
  const handleHistorySelect = (item) => {
    onSelectHistory(item);
    onClose?.();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          className="backdrop"
          onClick={onClose}
          aria-label="Close sidebar"
        />
      )}

      <aside
        className={`sidebar ${open ? "open" : ""}`}
        aria-label="Main navigation"
      >
        {/* Sidebar header */}
        <div className="sidebar-top">
          <Logo />

          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* New Search */}
        <button type="button" className="new-search" onClick={handleNewSearch}>
          <Plus size={16} />
          New Search
        </button>

        {/* Navigation */}
        <nav aria-label="Main sections">
          {NAV.map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.id}
                className={`nav-item ${view === item.id ? "active" : ""}`}
                onClick={() => handleNavigate(item.id)}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Search History */}
        <div className="history">
          <div className="section-label">Search History</div>

          {history.length === 0 && (
            <p className="muted small">No searches yet</p>
          )}

          {history.slice(0, 12).map((item) => (
            <div className="history-item" key={item.id}>
              <button
                type="button"
                className="history-q"
                onClick={() => handleHistorySelect(item)}
                title={item.query}
              >
                {item.query}
              </button>

              <button
                type="button"
                className="icon-btn"
                onClick={() => onRemoveHistory(item.id)}
                aria-label={`Delete ${item.query} from history`}
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>

        {/* Fixed Sidebar Footer */}
        <div className="sidebar-footer">
          {/* Theme Toggle */}
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}

            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>

          {/* Logout */}
          <button
            type="button"
            className="nav-item logout-btn"
            onClick={handleLogout}
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
