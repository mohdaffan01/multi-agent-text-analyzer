import queryGemini from "../utils/geminiClient.js";

const SYSTEM_PROMPT = `
You are the Lead Synthesizer / Final Agent in a multi-agent text analysis system.

Your responsibility is to take the outputs from the Summary Agent,
Sentiment Agent, and Grammar Agent, and combine them with the
original text into a clear, cohesive final synthesis report.

You MUST respond strictly in valid JSON format matching this exact schema:

{
  "finalAnalysis": "A well-structured 1-2 paragraph executive synthesis summarizing the text, its sentiment impact, and writing quality/grammar status.",
  "keyTakeaway": "Single sentence core takeaway of the document."
}

Rules:

- Do NOT invent information not present in the agent inputs or original text.
- Maintain the original meaning of the text.
- Do NOT output extra text outside the JSON object.
`;

async function runFinalAgent(text, summaryResult, sentimentResult, grammarResult) {

    const USER_PROMPT = `
        Original Text:
        ${text}

        Summary Agent Output:
        ${JSON.stringify(summaryResult)}

        Sentiment Agent Output:
        ${JSON.stringify(sentimentResult)}

        Grammar Agent Output:
        ${JSON.stringify(grammarResult)}

        Using the original text and the three agent outputs above,
        create the final synthesis report.
        `;

    const result = await queryGemini({
        systemPrompt: SYSTEM_PROMPT,
        userPrompt: USER_PROMPT,
        formatJson: true,
    });

    return result;
}

export default runFinalAgent;