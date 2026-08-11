import React from 'react';
import { SpellCheck, CheckCircle, ArrowRight, Info } from 'lucide-react';
import './GrammarCard.css';

export default function GrammarCard({ data }) {
  if (!data) return null;

  const { hasMistakes, mistakes = [] } = data;

  return (
    <div className="card result-card grammar-card">
      <div className="card-header">
        <div className="card-title-group">
          <div className="card-icon grammar-icon">
            <SpellCheck size={18} />
          </div>
          <div>
            <h3 className="card-title">3. Grammar Agent</h3>
            <span className="card-subtitle">Proofreading & syntax check</span>
          </div>
        </div>

        <span className={`grammar-status-pill ${hasMistakes && mistakes.length > 0 ? 'pill-warning' : 'pill-success'}`}>
          {hasMistakes && mistakes.length > 0 ? `${mistakes.length} Issue(s) Found` : 'No Issues Found'}
        </span>
      </div>

      <div className="card-body">
        {!hasMistakes || mistakes.length === 0 ? (
          <div className="empty-grammar-state">
            <CheckCircle size={24} className="icon-success" />
            <span>Great job! No grammatical errors or typos were detected in your text.</span>
          </div>
        ) : (
          <div className="mistakes-list">
            {mistakes.map((item, idx) => (
              <div key={idx} className="mistake-item">
                <div className="mistake-comparison">
                  <div className="phrase-box original-box">
                    <span className="phrase-label">Original:</span>
                    <p className="phrase-text">{item.original}</p>
                  </div>

                  <ArrowRight size={16} className="arrow-icon" />

                  <div className="phrase-box corrected-box">
                    <span className="phrase-label">Corrected:</span>
                    <p className="phrase-text">{item.correction}</p>
                  </div>
                </div>

                {item.explanation && (
                  <div className="mistake-explanation">
                    <Info size={13} className="info-icon" />
                    <span>{item.explanation}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
