import { StateChange } from '../types';
import './ResourceInventory.css';

interface ResourceInventoryProps {
  stateChanges: StateChange[];
}

export default function ResourceInventory({ stateChanges }: ResourceInventoryProps) {
  if (stateChanges.length === 0) {
    return (
      <div className="resource-inventory-card">
        <h2>📦 Resource Inventory</h2>
        <p className="no-changes">No resource changes detected</p>
      </div>
    );
  }

  return (
    <div className="resource-inventory-card">
      <h2>📦 Resource Inventory</h2>
      <div className="resource-changes">
        {stateChanges.map((change, i) => (
          <div key={i} className="account-resources">
            <h3>Account: {change.account}</h3>

            {change.resourcesAdded.length > 0 && (
              <div className="resources-section">
                <h4>➕ Added Resources</h4>
                <div className="resources-list">
                  {change.resourcesAdded.map((resource, j) => (
                    <div key={j} className="resource-item resource-added">
                      <strong>{resource.type}</strong>
                      <pre>{JSON.stringify(resource.data, null, 2)}</pre>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {change.resourcesRemoved.length > 0 && (
              <div className="resources-section">
                <h4>➖ Removed Resources</h4>
                <div className="resources-list">
                  {change.resourcesRemoved.map((resource, j) => (
                    <div key={j} className="resource-item resource-removed">
                      <strong>{resource.type}</strong>
                      <pre>{JSON.stringify(resource.data, null, 2)}</pre>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {change.resourcesModified.length > 0 && (
              <div className="resources-section">
                <h4>🔄 Modified Resources</h4>
                <div className="resources-list">
                  {change.resourcesModified.map((resource, j) => (
                    <div key={j} className="resource-item resource-modified">
                      <strong>{resource.type}</strong>
                      <div className="resource-diff">
                        <div className="diff-before">
                          <span className="diff-label">Before:</span>
                          <pre>{JSON.stringify(resource.before, null, 2)}</pre>
                        </div>
                        <div className="diff-after">
                          <span className="diff-label">After:</span>
                          <pre>{JSON.stringify(resource.after, null, 2)}</pre>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
