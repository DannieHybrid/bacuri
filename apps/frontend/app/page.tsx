'use client';

import { useState } from 'react';
import ContractForm from '@/components/ContractForm';
import SummaryCard from '@/components/SummaryCard';
import ResourceInventory from '@/components/ResourceInventory';
import SimulationTimeline from '@/components/SimulationTimeline';
import SafetyScore from '@/components/SafetyScore';
import AttackScenarios from '@/components/AttackScenarios';
import { SimulationResult } from '@/types';

export default function Home() {
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 text-white py-12 px-6 text-center shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-white/10 opacity-50"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-extrabold mb-3 tracking-tight drop-shadow-lg">
            Bacuri - Transaction Simulator
          </h1>
          <p className="text-xl opacity-95 font-medium">
            Simulate Move transactions safely before signing
          </p>
        </div>
      </header>

      <main className="flex-1 px-6 py-8 max-w-[1800px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex flex-col gap-6">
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
                console.log('Selected scenario:', scenario);
              }}
            />
          </div>

          <div className="flex flex-col gap-6">
            {simulationResult && (
              <>
                <SafetyScore score={simulationResult.safetyScore} />
                <SummaryCard result={simulationResult} />
                <ResourceInventory stateChanges={simulationResult.stateChanges} />
                <SimulationTimeline timeline={simulationResult.timeline} />
              </>
            )}

            {!simulationResult && (
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-12 text-center text-slate-400 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent animate-shimmer"></div>
                <p className="text-lg font-medium mb-2 relative z-10">
                  Enter a contract address and function to simulate a transaction
                </p>
                <p className="text-base relative z-10">
                  Or select a preset attack scenario to see security analysis in action
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
