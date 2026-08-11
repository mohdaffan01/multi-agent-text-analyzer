import React from 'react';
import { Layers, Lightbulb, ShieldCheck } from 'lucide-react';
import './FinalAnalysisCard.css';

export default function FinalAnalysisCard({ data }) {
  if (!data) return null;

  const { finalAnalysis, keyTakeaway } = data;

  return (
    <div className="card result-card final-card">
      <div className="card-header">
        <div className="card-title-group">
          <div className="card-icon final-icon">
            <Layers size={18} />
          </div>
          <div>
            <h3 className="card-title">4. Final Synthesis Agent</h3>
            <span className="card-subtitle">Holistic combined analysis report</span>
          </div>
        </div>

        <span className="synthesis-badge">
          <ShieldCheck size={13} /> Verified Synthesis
        </span>
      </div>

      <div className="card-body">
        <div className="final-analysis-block">
          <h4 className="block-label">Combined Report</h4>
          <p className="final-analysis-text">{finalAnalysis || 'No synthesis report generated.'}</p>
        </div>

        {keyTakeaway && (
          <div className="takeaway-box">
            <div className="takeaway-header">
              <Lightbulb size={16} className="takeaway-icon" />
              <span>Core Takeaway</span>
            </div>
            <p className="takeaway-text">{keyTakeaway}</p>
          </div>
        )}
      </div>
    </div>
  );
}
