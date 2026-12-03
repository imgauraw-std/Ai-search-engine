import { useState } from "react";
import { ArrowUp } from "lucide-react";

export default function SearchBar({
  onSubmit,
  placeholder = "Ask anything...",
  autoFocus = false,
  disabled = false,
}) {
  const [value, setValue] = useState("");

  const submit = (e) => {
    e.preventDefault();

    const query = value.trim();

    if (!query || disabled) return;

    onSubmit(query);
    setValue("");
  };

  return (
    <div className="searchbar-container">
      <form className="searchbar" onSubmit={submit}>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          autoFocus={autoFocus}
          maxLength={500}
          aria-label="Search"
        />

        <button
          type="submit"
          className="send-btn"
          disabled={!value.trim() || disabled}
          aria-label="Search"
        >
          <ArrowUp size={18} />
        </button>
      </form>
    </div>
  );
}
