import { TimelineStep } from '../types';
import './SimulationTimeline.css';

interface SimulationTimelineProps {
  timeline: TimelineStep[];
}

export default function SimulationTimeline({ timeline }: SimulationTimelineProps) {
  const getPhaseIcon = (phase: string) => {
    switch (phase) {
      case 'input':
        return '📥';
      case 'execution':
        return '⚙️';
      case 'result':
        return '✅';
      default:
        return '•';
    }
  };

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'input':
        return '#3b82f6';
      case 'execution':
        return '#8b5cf6';
      case 'result':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  return (
    <div className="simulation-timeline-card">
      <h2>⏱️ Simulation Timeline</h2>
      <div className="timeline">
        {timeline.map((step, index) => (
          <div key={index} className="timeline-item">
            <div
              className="timeline-marker"
              style={{ backgroundColor: getPhaseColor(step.phase) }}
            >
              {getPhaseIcon(step.phase)}
            </div>
            <div className="timeline-content">
              <div className="timeline-header">
                <span className="timeline-phase">{step.phase.toUpperCase()}</span>
                <span className="timeline-time">
                  {new Date(step.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <p className="timeline-description">{step.description}</p>
              {step.data && (
                <details className="timeline-details">
                  <summary>View Details</summary>
                  <pre>{JSON.stringify(step.data, null, 2)}</pre>
                </details>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
