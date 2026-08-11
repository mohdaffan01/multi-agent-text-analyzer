import React from 'react';
import { FileText, Check } from 'lucide-react';
import './SummaryCard.css';

export default function SummaryCard({ data }) {
  if (!data) return null;

  const { summary, keyPoints = [] } = data;

  return (
    <div className="card result-card summary-card">
      <div className="card-header">
        <div className="card-title-group">
          <div className="card-icon summary-icon">
            <FileText size={18} />
          </div>
          <div>
            <h3 className="card-title">1. Summary Agent</h3>
            <span className="card-subtitle">Concise abstraction & key points</span>
          </div>
        </div>
      </div>

      <div className="card-body">
        <div className="summary-block">
          <h4 className="block-label">Overview Summary</h4>
          <p className="summary-text">{summary || 'No summary available.'}</p>
        </div>

        {keyPoints.length > 0 && (
          <div className="keypoints-block">
            <h4 className="block-label">Key Points</h4>
            <ul className="keypoints-list">
              {keyPoints.map((point, idx) => (
                <li key={idx} className="keypoint-item">
                  <Check size={14} className="keypoint-check" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
