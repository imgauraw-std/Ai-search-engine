const CHUNK_SIZE = 1200;
const CHUNK_OVERLAP = 200;

// Common words that do not help identify relevant content.
const STOP_WORDS = new Set([
  "the",
  "is",
  "are",
  "was",
  "were",
  "what",
  "why",
  "how",
  "when",
  "where",
  "who",
  "which",
  "this",
  "that",
  "these",
  "those",
  "a",
  "an",
  "and",
  "or",
  "of",
  "in",
  "on",
  "to",
  "for",
  "with",
  "from",
  "does",
  "do",
  "did",
  "can",
  "could",
  "would",
  "should",
  "explain",
  "describe",
  "tell",
  "me",
  "about",
  "please",
  "give",
  "show",
  "find",
  "into",
  "its",
  "their",
]);

// Split document text into overlapping chunks.
export function splitIntoChunks(text) {
  if (typeof text !== "string" || !text.trim()) {
    return [];
  }

  const cleanText = text.replace(/\s+/g, " ").trim();
  const chunks = [];

  let start = 0;

  while (start < cleanText.length) {
    const end = Math.min(start + CHUNK_SIZE, cleanText.length);

    chunks.push({
      id: chunks.length + 1,
      text: cleanText.slice(start, end),
    });

    if (end === cleanText.length) break;

    start = end - CHUNK_OVERLAP;
  }

  return chunks;
}

// Extract meaningful keywords from a question.
function extractKeywords(text) {
  return (
    text
      .toLowerCase()
      .match(/\b[a-z0-9]+\b/g)
      ?.filter((word) => word.length > 2 && !STOP_WORDS.has(word)) || []
  );
}

// Retrieve the most relevant document chunks.
export function retrieveRelevantChunks(chunks, question, limit = 5) {
  if (!Array.isArray(chunks) || chunks.length === 0) {
    return [];
  }

  const keywords = [...new Set(extractKeywords(question))];

  if (keywords.length === 0) {
    return chunks.slice(0, limit);
  }

  const scoredChunks = chunks.map((chunk) => {
    const content = chunk.text.toLowerCase();
    let score = 0;

    for (const keyword of keywords) {
      const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      const matches = content.match(new RegExp(`\\b${escapedKeyword}\\b`, "g"));

      if (matches) {
        // Reward chunks containing the keyword.
        // Repeated occurrences receive a smaller additional reward.
        score += 1 + Math.min(matches.length - 1, 3) * 0.25;
      }
    }

    return {
      ...chunk,
      score,
    };
  });

  const relevantChunks = scoredChunks
    .filter((chunk) => chunk.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .sort((a, b) => a.id - b.id);

  // Fallback: if no keyword matches, return the first chunks.
  if (relevantChunks.length === 0) {
    return chunks.slice(0, Math.min(limit, chunks.length));
  }

  return relevantChunks;
}
