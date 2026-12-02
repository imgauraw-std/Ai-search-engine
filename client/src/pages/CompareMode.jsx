import { useState } from "react";
import { compareApi, searchApi } from "../services/api";
import AnswerCard from "../components/AnswerCard";
import RelatedQuestions from "../components/RelatedQuestions";

export default function CompareMode({ onAddHistory }) {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // Compare two topics
  const run = async (e) => {
    e.preventDefault();

    if (!a.trim() || !b.trim()) return;

    const topicA = a.trim();
    const topicB = b.trim();
    const query = `${topicA} vs ${topicB}`;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await compareApi({
        a: topicA,
        b: topicB,
      });

      setResult(response);

      // Save comparison in history
      await onAddHistory(
        query,
        "compare",
        response.answer || "",
        response.sources || [],
        response.relatedQuestions || [],
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Search when a related question is clicked
  const followUp = async (question) => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await searchApi({
        query: question,
      });

      setResult(response);

      // Save related question as a web search
      await onAddHistory(
        question,
        "web",
        response.answer || "",
        response.sources || [],
        response.relatedQuestions || [],
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>Compare Mode</h2>

      <p className="muted">Compare two topics side by side in a table.</p>

      <form className="compare-form" onSubmit={run}>
        <input
          className="text-input"
          value={a}
          onChange={(e) => setA(e.target.value)}
          placeholder="Topic A (e.g. TCP)"
          maxLength={100}
        />

        <span className="muted">vs</span>

        <input
          className="text-input"
          value={b}
          onChange={(e) => setB(e.target.value)}
          placeholder="Topic B (e.g. UDP)"
          maxLength={100}
        />

        <button
          className="primary-btn"
          type="submit"
          disabled={loading || !a.trim() || !b.trim()}
        >
          {loading ? "Comparing..." : "Compare"}
        </button>
      </form>

      {loading && <p className="muted top-gap">Generating response...</p>}

      {error && <div className="error-box top-gap">{error}</div>}

      {result && (
        <div className="top-gap">
          <AnswerCard answer={result.answer} showExplain={false} />

          <RelatedQuestions
            questions={result.relatedQuestions}
            onPick={followUp}
          />
        </div>
      )}
    </div>
  );
}
