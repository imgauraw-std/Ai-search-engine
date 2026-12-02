import { useState } from "react";
import { studyApi } from "../services/api";
import SearchBar from "../components/SearchBar";
import AnswerCard from "../components/AnswerCard";

export default function StudyMode({ onAddHistory }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const run = async (topic) => {
    const query = topic.trim();

    if (!query) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await studyApi({ topic: query });

      setResult(response);

      // Save the study session in history
      await onAddHistory(
        query,
        "study",
        response.answer || "",
        [],
        response.relatedQuestions || [],
      );
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>Study Mode</h2>
      <p className="muted">
        Enter a topic and get notes, definitions and important points.
      </p>

      <SearchBar
        onSubmit={run}
        placeholder="e.g. Deadlocks in operating systems"
        disabled={loading}
      />

      {loading && (
        <div className="card skeleton top-gap">
          <div className="line" />
          <div className="line" />
        </div>
      )}

      {error && <div className="error-box top-gap">{error}</div>}

      {result && (
        <div className="top-gap">
          <AnswerCard answer={result.answer} showExplain={false} />
        </div>
      )}
    </div>
  );
}
