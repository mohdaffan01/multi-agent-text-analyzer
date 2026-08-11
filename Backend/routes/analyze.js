import express from "express";

import runSummaryAgent from "../agents/summaryAgent.js";
import runSentimentAgent from "../agents/sentimentAgent.js";
import runGrammarAgent from "../agents/grammarAgent.js";
import runFinalAgent from "../agents/finalAgent.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    // Get text from request body
    const { text } = req.body || {};

    // Validate text input
    if (!text || typeof text !== "string" || !text.trim()) {
      return res.status(400).json({
        error: "Text is required. Please send a valid string in the 'text' field.",
      });
    }

    // Run first three agents concurrently
    const [summary, sentiment, grammar] = await Promise.all([
      runSummaryAgent(text.trim()),
      runSentimentAgent(text.trim()),
      runGrammarAgent(text.trim()),
    ]);

    // Run Final Agent with results from the 3 agents
    const finalAnalysis = await runFinalAgent(
      text.trim(),
      summary,
      sentiment,
      grammar
    );

    // Return structured results
    return res.json({
      summary,
      sentiment,
      grammar,
      finalAnalysis,
    });

  } catch (error) {
    console.error("[AnalyzeRoute] Error during multi-agent analysis:", error.message || error);

    const errorMessage = error.message || "Analysis failed due to an internal server error.";

    return res.status(500).json({
      error: errorMessage,
    });
  }
});

export default router;