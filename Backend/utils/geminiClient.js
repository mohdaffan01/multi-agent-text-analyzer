import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Supported valid Gemini models ordered by highest speed & quota allowance
const validModels = [
  process.env.GEMINI_MODEL || "gemini-2.0-flash-lite",
  "gemini-2.0-flash-lite",
  "gemini-2.0-flash",
  "gemini-2.5-flash",
  "gemini-2.5-pro",
];

function getGenAIClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === "") {
    throw new Error("GEMINI_API_KEY is missing in Backend/.env file");
  }
  return new GoogleGenAI({ apiKey: apiKey.trim() });
}

async function queryGemini({
  systemPrompt,
  userPrompt,
  formatJson = true,
  model,
}) {
  const genAI = getGenAIClient();
  
  // Unique list of models to try, prioritizing lightweight gemini-2.0-flash-lite
  const requestedModel = model || process.env.GEMINI_MODEL || "gemini-2.0-flash-lite";
  const modelsToTry = Array.from(new Set([requestedModel, ...validModels]));

  let lastError;
  let quotaExceededCount = 0;

  for (const modelName of modelsToTry) {
    try {
      const response = await genAI.models.generateContent({
        model: modelName,
        contents: userPrompt,
        config: {
          systemInstruction: systemPrompt,
          ...(formatJson && {
            responseMimeType: "application/json",
          }),
        },
      });

      let text = response.text;
      if (!text) {
        throw new Error("Empty response received from Gemini AI model.");
      }

      // Clean Markdown code blocks (e.g. ```json ... ```)
      if (formatJson) {
        text = text.trim();
        if (text.startsWith("```")) {
          text = text.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "").trim();
        }
        return JSON.parse(text);
      }

      return text;
    } catch (error) {
      lastError = error;
      const status = error?.status || error?.response?.status;
      const errorMsg = error?.message || String(error);

      console.warn(`[GeminiClient] Model ${modelName} failed (${status || 'N/A'}): ${errorMsg}`);

      if (status === 429 || errorMsg.includes("quota") || errorMsg.includes("RESOURCE_EXHAUSTED")) {
        quotaExceededCount++;
      }

      // If model not found or temporary error, try next candidate model
      if (status === 404 || status === 503 || errorMsg.includes("not found")) {
        continue;
      }
    }
  }

  // If all tried models failed due to quota limits
  if (quotaExceededCount > 0) {
    throw new Error(
      "Gemini API Quota Exceeded (HTTP 429 Rate Limit). Your current API key has reached its free tier quota limit. Please generate a new free API key at https://aistudio.google.com/app/apikey and update GEMINI_API_KEY in Backend/.env."
    );
  }

  // Parse error message cleanly if it's JSON formatted
  let finalMessage = lastError?.message || String(lastError);
  try {
    const parsed = JSON.parse(finalMessage);
    if (parsed?.error?.message) {
      finalMessage = parsed.error.message;
    }
  } catch (e) {
    // Keep original string
  }

  throw new Error(finalMessage);
}

export default queryGemini;