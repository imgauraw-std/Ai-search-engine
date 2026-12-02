import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is missing from the .env file");
}

const ai = new GoogleGenAI({ apiKey });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function generateAnswer(query) {
  const maxRetries = 1;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      console.log("Sending request to Gemini 3.6 Flash...");

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: query,
      });

      return response.text;
    } catch (error) {
      const status = error.status || error.code;

      const isTemporaryError =
        status === 503 || status === 429 || status === 500;

      if (!isTemporaryError || attempt === maxRetries) {
        throw error;
      }

      const delay = 2000 * Math.pow(2, attempt);

      console.log(
        `Gemini temporarily unavailable. Retrying in ${delay / 1000}s...`,
      );

      await sleep(delay);
    }
  }
}
