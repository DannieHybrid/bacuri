'use client';

import { useState, useEffect } from 'react';
import { AttackScenario } from '@/types';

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
        return 'border-red-500/50 bg-red-500/10';
      case 'resource_loss':
        return 'border-orange-500/50 bg-orange-500/10';
      case 'access_control':
        return 'border-purple-500/50 bg-purple-500/10';
      case 'reentrancy':
        return 'border-pink-500/50 bg-pink-500/10';
      default:
        return 'border-slate-500/50 bg-slate-500/10';
    }
  };

  if (loading) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl">
        <h2 className="text-2xl font-bold mb-4 text-slate-100">Attack Scenarios</h2>
        <p className="text-slate-400">Loading scenarios...</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl relative overflow-hidden transition-all duration-300 hover:border-purple-500/40">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-indigo-600"></div>
      
      <h2 className="text-2xl font-bold mb-2 text-slate-100 flex items-center gap-2">
        Attack Scenarios
      </h2>
      <p className="text-slate-400 mb-6 text-sm leading-relaxed">
        Select a preset attack scenario to see security analysis in action
      </p>
      
      <div className="space-y-4">
        {scenarios.map((scenario) => (
          <div
            key={scenario.id}
            onClick={() => onSelectScenario(scenario)}
            className={`p-5 rounded-xl border-l-4 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${getCategoryColor(scenario.category)} border border-slate-700/50 relative overflow-hidden group`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            
            <div className="flex items-start gap-4 mb-3 relative z-10">
              <span className="text-3xl filter drop-shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                {getCategoryIcon(scenario.category)}
              </span>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-100 mb-1">{scenario.name}</h3>
                <span className={`inline-block text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md ${
                  scenario.category === 'unauthorized_mint' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                  scenario.category === 'resource_loss' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
                  scenario.category === 'access_control' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' :
                  'bg-pink-500/20 text-pink-400 border border-pink-500/30'
                }`}>
                  {scenario.category.replace('_', ' ')}
                </span>
              </div>
            </div>
            
            <p className="text-slate-300 mb-4 text-sm leading-relaxed relative z-10">
              {scenario.description}
            </p>
            
            <div className="mb-4 p-3 bg-black/20 rounded-lg border border-slate-700/50 relative z-10">
              <strong className="block text-xs font-semibold text-slate-300 mb-2">Expected Issues:</strong>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-400">
                {scenario.expectedIssues.map((issue, i) => (
                  <li key={i}>{issue}</li>
                ))}
              </ul>
            </div>
            
            <button className="w-full py-2.5 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 relative z-10 flex items-center justify-center gap-2">
              Try This Scenario →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
