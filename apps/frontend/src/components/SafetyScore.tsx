import { SafetyScore as SafetyScoreType } from '../types';
import './SafetyScore.css';

interface SafetyScoreProps {
  score: SafetyScoreType;
}

export default function SafetyScore({ score }: SafetyScoreProps) {
  const getColor = () => {
    switch (score.level) {
      case 'safe':
        return '#10b981';
      case 'warning':
        return '#f59e0b';
      case 'dangerous':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getIcon = () => {
    switch (score.level) {
      case 'safe':
        return '✅';
      case 'warning':
        return '⚠️';
      case 'dangerous':
        return '🚨';
      default:
        return '❓';
    }
  };

  return (
    <div className="safety-score-card">
      <div className="safety-score-header">
        <h2>🛡️ Safety Score</h2>
        <div
          className="safety-score-badge"
          style={{ backgroundColor: getColor() }}
        >
          {getIcon()} {score.level.toUpperCase()}
        </div>
      </div>

      <div className="safety-score-value">
        <div className="score-number">{score.score}</div>
        <div className="score-label">out of 100</div>
      </div>

      <div className="safety-factors">
        <h3>Factors:</h3>
        <ul>
          {score.factors.map((factor, index) => (
            <li key={index} className={`factor factor-${factor.impact}`}>
              <span className="factor-icon">
                {factor.impact === 'positive' ? '✓' : factor.impact === 'negative' ? '✗' : '○'}
              </span>
              <div className="factor-content">
                <strong>{factor.name}</strong>
                <span>{factor.description}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
