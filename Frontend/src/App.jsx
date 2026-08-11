import React from "react";
import { useState } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import TextInput from "./components/TextInput.jsx";
import GrammarCard from "./components/GrammarCard.jsx";
import SummaryCard from "./components/SummaryCard.jsx";
import SentimentCard from "./components/SentimentCard.jsx";
import FinalAnalysisCard from "./components/FinalAnalysisCard.jsx";
import { analyzeText } from "./api";


function App() {
  const [text, setText] = React.useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError("Please enter some text before analyzing.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setResults(null);
    try {
      const data = await analyzeText(text.trim());
      setResults(data);
    } catch (err) {
      console.error("Analysis Error:", err);
      setError(err.message || "An unexpected error occurred during multi-agent analysis.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Header />

      <main className="main-container">
        <section className="content-section">
          <section className="input-section">
            <TextInput text={text} setText={setText} onAnalyze={handleAnalyze} isLoading={isLoading} error={error} />
          </section>
        </section>

        {results && (
          <section className="results-section">
            <h2 className="results-heading">Multi-Agent Analysis Results</h2>

            <div className="cards-grid">
              <SummaryCard data={results.summary} />
              <SentimentCard data={results.sentiment} />
              <GrammarCard data={results.grammar} />
              <FinalAnalysisCard data={results.finalAnalysis} />
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <p>Multi-Agent Text Analyzer • Powered by Google Gemini AI & Express Orchestrator</p>
      </footer>
    </div>
  );
}

export default App;
