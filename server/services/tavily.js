const TAVILY_API_URL = "https://api.tavily.com/search";

export async function searchWeb(query) {
  const apiKey = process.env.TAVILY_API_KEY;

  if (!apiKey) {
    throw new Error("TAVILY_API_KEY is missing from the .env file");
  }

  if (typeof query !== "string" || !query.trim()) {
    throw new Error("A valid search query is required");
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(TAVILY_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        query: query.trim(),
        search_depth: "basic",
        max_results: 5,
      }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const message = data?.detail || data?.error || `HTTP ${response.status}`;

      throw new Error(`Tavily API Error: ${message}`);
    }

    if (!Array.isArray(data?.results)) {
      throw new Error("Tavily returned an invalid response");
    }

    return data.results
      .filter(
        (result) =>
          typeof result.title === "string" &&
          typeof result.url === "string" &&
          typeof result.content === "string",
      )
      .map((result) => ({
        title: result.title,
        url: result.url,
        content: result.content,
        score: result.score,
      }));
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Tavily request timed out. Please try again.");
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
