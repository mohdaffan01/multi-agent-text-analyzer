import queryGemini  from "../utils/geminiClient.js"; // Import the queryGemini function from the geminiClient module

const SYSTEM_PROMPT = `
  You are a professional text summarization agent.
  Summarize the provided text.
`;

async function runSummaryAgent(text) {
  const result = await queryGemini({
    systemPrompt: `
      You are a professional text summarization agent.
      Summarize the provided text.
      Return JSON in this format:
      {
        "summary": "short summary here",
        "keyPoints": [
          "key point 1",
          "key point 2",
          "key point 3"
        ]
      }
    `,
    userPrompt: `Summarize the following:\n\n${text}`,
    formatJson: true,
  });

  return result;
}

export  default runSummaryAgent ;