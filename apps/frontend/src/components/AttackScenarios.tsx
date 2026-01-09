import { useState, useEffect } from 'react';
import { AttackScenario } from '../types';
import './AttackScenarios.css';

interface AttackScenariosProps {
  onSelectScenario: (scenario: AttackScenario) => void;
}

export default function AttackScenarios({ onSelectScenario }: AttackScenariosProps) {
  const [scenarios, setScenarios] = useState<AttackScenario[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/scenarios')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setScenarios(data.data);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load scenarios:', error);
        setLoading(false);
      });
  }, []);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'unauthorized_mint':
        return '🪙';
      case 'resource_loss':
        return '💸';
      case 'access_control':
        return '🔒';
      case 'reentrancy':
        return '🔄';
      default:
        return '⚠️';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'unauthorized_mint':
        return '#ef4444';
      case 'resource_loss':
        return '#f59e0b';
      case 'access_control':
        return '#8b5cf6';
      case 'reentrancy':
        return '#ec4899';
      default:
        return '#6b7280';
    }
  };

  if (loading) {
    return (
      <div className="attack-scenarios-card">
        <h2>🎯 Attack Scenarios</h2>
        <p>Loading scenarios...</p>
      </div>
    );
  }

  return (
    <div className="attack-scenarios-card">
      <h2>🎯 Attack Scenarios</h2>
      <p className="scenarios-description">
        Select a preset attack scenario to see security analysis in action
      </p>
      <div className="scenarios-list">
        {scenarios.map((scenario) => (
          <div
            key={scenario.id}
            className="scenario-item"
            onClick={() => onSelectScenario(scenario)}
            style={{
              borderLeftColor: getCategoryColor(scenario.category),
            }}
          >
            <div className="scenario-header">
              <span className="scenario-icon">
                {getCategoryIcon(scenario.category)}
              </span>
              <div className="scenario-info">
                <h3>{scenario.name}</h3>
                <span
                  className="scenario-category"
                  style={{ color: getCategoryColor(scenario.category) }}
                >
                  {scenario.category.replace('_', ' ')}
                </span>
              </div>
            </div>
            <p className="scenario-description">{scenario.description}</p>
            <div className="scenario-issues">
              <strong>Expected Issues:</strong>
              <ul>
                {scenario.expectedIssues.map((issue, i) => (
                  <li key={i}>{issue}</li>
                ))}
              </ul>
            </div>
            <button className="scenario-button">Try This Scenario →</button>
          </div>
        ))}
      </div>
    </div>
  );
}
