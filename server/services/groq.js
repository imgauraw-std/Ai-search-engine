const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

const DEFAULT_SYSTEM_PROMPT = `
You are an AI search assistant.

Your task is to:
1. Answer the user's question using the provided web search results.
2. Generate exactly 3 relevant follow-up questions.

Instructions:
- Give a clear and helpful answer.
- Use simple language.
- Base factual claims on the provided sources.
- Do not invent facts or sources.
- Follow-up questions must be relevant to the user's original question.
- Return ONLY valid JSON in this exact structure:

{
  "answer": "Your detailed answer here",
  "relatedQuestions": [
    "First related question?",
    "Second related question?",
    "Third related question?"
  ]
}
`;

export async function generateAnswer(
  prompt,
  systemPrompt = DEFAULT_SYSTEM_PROMPT,
) {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("GROQ_API_KEY is missing from the .env file");
  }

  if (typeof prompt !== "string" || !prompt.trim()) {
    throw new Error("A valid prompt is required");
  }

  // Abort request if Groq takes too long.
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        response_format: {
          type: "json_object",
        },
      }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const message = data?.error?.message || `HTTP ${response.status}`;

      throw new Error(`Groq API Error: ${message}`);
    }

    const content = data?.choices?.[0]?.message?.content;

    if (typeof content !== "string" || !content.trim()) {
      throw new Error("Groq returned an empty response");
    }

    let result;

    try {
      result = JSON.parse(content);
    } catch {
      throw new Error("Groq returned an invalid JSON response");
    }

    if (
      typeof result.answer !== "string" ||
      !Array.isArray(result.relatedQuestions)
    ) {
      throw new Error("Groq returned an unexpected response format");
    }

    const relatedQuestions = result.relatedQuestions
      .filter(
        (question) =>
          typeof question === "string" && question.trim().length > 0,
      )
      .slice(0, 3);

    return {
      answer: result.answer,
      relatedQuestions,
    };
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Groq request timed out. Please try again.");
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
