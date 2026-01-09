import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ContractForm from './components/ContractForm';
import SummaryCard from './components/SummaryCard';
import ResourceInventory from './components/ResourceInventory';
import SimulationTimeline from './components/SimulationTimeline';
import SafetyScore from './components/SafetyScore';
import AttackScenarios from './components/AttackScenarios';
import { SimulationResult } from './types';
import './App.css';

const queryClient = new QueryClient();

function App() {
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="app">
        <header className="app-header">
          <h1>🔬 Bacuri - Transaction Simulator</h1>
          <p>Simulate Move transactions safely before signing</p>
        </header>

        <main className="app-main">
          <div className="app-layout">
            <div className="left-panel">
              <ContractForm
                onSimulate={async (request) => {
                  setLoading(true);
                  try {
                    const response = await fetch('/api/simulate', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(request),
                    });
                    const data = await response.json();
                    if (data.success) {
                      setSimulationResult(data.result);
                    }
                  } catch (error) {
                    console.error('Simulation error:', error);
                  } finally {
                    setLoading(false);
                  }
                }}
                loading={loading}
              />

              <AttackScenarios
                onSelectScenario={(scenario) => {
                  // Auto-fill form with scenario
                  console.log('Selected scenario:', scenario);
                }}
              />
            </div>

            <div className="right-panel">
              {simulationResult && (
                <>
                  <SafetyScore score={simulationResult.safetyScore} />
                  <SummaryCard result={simulationResult} />
                  <ResourceInventory stateChanges={simulationResult.stateChanges} />
                  <SimulationTimeline timeline={simulationResult.timeline} />
                </>
              )}

              {!simulationResult && (
                <div className="empty-state">
                  <p>👆 Enter a contract address and function to simulate a transaction</p>
                  <p>Or select a preset attack scenario to see security analysis in action</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </QueryClientProvider>
  );
}

export default App;
