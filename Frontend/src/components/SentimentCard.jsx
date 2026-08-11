import React from 'react';
import { Smile, Frown, Meh, HeartHandshake } from 'lucide-react';
import './SentimentCard.css';

export default function SentimentCard({ data }) {
  if (!data) return null;

  const { sentiment = 'Neutral', explanation } = data;

  const getSentimentDetails = (type) => {
    switch (type?.toLowerCase()) {
      case 'positive':
        return {
          icon: <Smile size={20} />,
          badgeClass: 'badge-positive',
          label: 'Positive Sentiment'
        };
      case 'negative':
        return {
          icon: <Frown size={20} />,
          badgeClass: 'badge-negative',
          label: 'Negative Sentiment'
        };
      default:
        return {
          icon: <Meh size={20} />,
          badgeClass: 'badge-neutral',
          label: 'Neutral Sentiment'
        };
    }
  };

  const details = getSentimentDetails(sentiment);

  return (
    <div className="card result-card sentiment-card">
      <div className="card-header">
        <div className="card-title-group">
          <div className="card-icon sentiment-icon">
            <HeartHandshake size={18} />
          </div>
          <div>
            <h3 className="card-title">2. Sentiment Agent</h3>
            <span className="card-subtitle">Emotional tone classification</span>
          </div>
        </div>

        <div className={`sentiment-badge ${details.badgeClass}`}>
          {details.icon}
          <span>{sentiment}</span>
        </div>
      </div>

      <div className="card-body">
        <div className="explanation-block">
          <h4 className="block-label">Analysis Reason</h4>
          <p className="explanation-text">{explanation || 'No detailed reason provided.'}</p>
        </div>
      </div>
    </div>
  );
}
