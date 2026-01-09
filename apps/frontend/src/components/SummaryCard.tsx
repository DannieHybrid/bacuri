import { SimulationResult } from '../types';
import './SummaryCard.css';

interface SummaryCardProps {
  result: SimulationResult;
}

export default function SummaryCard({ result }: SummaryCardProps) {
  const { explanation, gas, stateChanges, security } = result;

  return (
    <div className="summary-card">
      <h2>📊 What Changed?</h2>

      <div className="summary-section">
        <h3>Summary</h3>
        <p>{explanation.summary}</p>
      </div>

      <div className="summary-section">
        <h3>Gas Usage</h3>
        <div className="gas-info">
          <div className="gas-bar">
            <div
              className="gas-bar-fill"
              style={{ width: `${gas.gasPercentage}%` }}
            />
          </div>
          <div className="gas-text">
            {gas.gasUsed.toLocaleString()} / {gas.gasLimit.toLocaleString()} ({gas.gasPercentage.toFixed(1)}%)
          </div>
          {gas.warnings.length > 0 && (
            <div className="gas-warnings">
              {gas.warnings.map((warning, i) => (
                <div key={i} className="warning">⚠️ {warning}</div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="summary-section">
        <h3>State Changes</h3>
        {stateChanges.length === 0 ? (
          <p className="no-changes">No state changes detected</p>
        ) : (
          <div className="state-changes-list">
            {stateChanges.map((change, i) => (
              <div key={i} className="state-change-item">
                <strong>Account: {change.account}</strong>
                {change.balanceChange !== 0 && (
                  <div className="balance-change">
                    Balance: {change.balanceChange > 0 ? '+' : ''}
                    {change.balanceChange.toLocaleString()}
                  </div>
                )}
                {change.resourcesAdded.length > 0 && (
                  <div className="resources-added">
                    +{change.resourcesAdded.length} resource(s) added
                  </div>
                )}
                {change.resourcesRemoved.length > 0 && (
                  <div className="resources-removed">
                    -{change.resourcesRemoved.length} resource(s) removed
                  </div>
                )}
                {change.resourcesModified.length > 0 && (
                  <div className="resources-modified">
                    {change.resourcesModified.length} resource(s) modified
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="summary-section">
        <h3>Security Issues</h3>
        {security.length === 0 ? (
          <p className="no-issues">✅ No security issues detected</p>
        ) : (
          <div className="security-issues-list">
            {security.map((issue, i) => (
              <div key={i} className={`security-issue issue-${issue.severity}`}>
                <div className="issue-header">
                  <strong>{issue.type}</strong>
                  <span className={`severity-badge severity-${issue.severity}`}>
                    {issue.severity}
                  </span>
                </div>
                <p>{issue.description}</p>
                {issue.recommendation && (
                  <p className="recommendation">💡 {issue.recommendation}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
