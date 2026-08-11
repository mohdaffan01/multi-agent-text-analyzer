import React from "react";
import { Play, RotateCcw } from "react-feather";
import "./TextInput.css";

function TextInput({ text, setText, onAnalyze, isLoading, error }) {

  const handleClear = () => {
    setText("");
  };
  
  return (
    <div className="card text-input-card">
      <h2 className="card-heading">Input Text</h2>

      <textarea
        id="text-input"
        className="text-textarea"
        rows={6}
        placeholder="Paste or type any paragraph here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isLoading}
      />

      {error && <p className="error-message">{error}</p>}

      <div className="input-actions">
        <button type="button" className="btn-secondary" onClick={handleClear} disabled={isLoading || !text}>
          <RotateCcw size={15} /> Clear
        </button>

        <button type="button" className="btn-primary" onClick={onAnalyze} disabled={isLoading || !text.trim()}>
          {isLoading ? (
            <>
              <div className="spinner-sm" /> Running Agents...
            </>
          ) : (
            <>
              <Play size={16} fill="currentColor" /> Analyze Text
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default TextInput;
