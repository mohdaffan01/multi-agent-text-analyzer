import queryGemini from "../utils/geminiClient.js";

const SYSTEM_PROMPT = `
You are a specialized Sentiment Analysis Agent in a multi-agent NLP system.

Your ONLY responsibility is to analyze the emotional tone of the input text and classify it as "Positive", "Negative", or "Neutral", accompanied by a short explanation.

You MUST respond strictly in valid JSON format matching this exact schema:

{
  "sentiment": "Positive" | "Negative" | "Neutral",
  "explanation": "A short 1-2 sentence explanation of why this sentiment was chosen based on specific words or tone in the text."
}

Rules:

- Do NOT include any text outside the JSON object.
- The "sentiment" field MUST be exactly one of: "Positive", "Negative", or "Neutral".
- Keep the explanation clear, objective, and brief.
`;

async function runSentimentAgent(text) {
  const result = await queryGemini({
    systemPrompt: SYSTEM_PROMPT,
    userPrompt: `Analyze the sentiment of the following text:\n\n${text}`,
    formatJson: true,
  });

  return result;
}

export default runSentimentAgent;