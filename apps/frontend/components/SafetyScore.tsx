'use client';

import { SafetyScore as SafetyScoreType } from '@/types';

interface SafetyScoreProps {
  score: SafetyScoreType;
}

export default function SafetyScore({ score }: SafetyScoreProps) {
  const getColor = () => {
    switch (score.level) {
      case 'safe':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'dangerous':
        return 'bg-red-500';
      default:
        return 'bg-slate-500';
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
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl relative overflow-hidden transition-all duration-300 hover:border-purple-500/40 hover:-translate-y-1">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-indigo-600"></div>
      
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-100">Safety Score</h2>
        <div className={`${getColor()} px-4 py-2 rounded-full text-white font-bold text-sm shadow-lg`}>
          {getIcon()} {score.level.toUpperCase()}
        </div>
      </div>

      <div className="text-center mb-6 p-6 bg-slate-900/50 rounded-2xl border border-slate-700/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-indigo-500/10"></div>
        <div className="text-6xl font-extrabold mb-2 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent relative z-10">
          {score.score}
        </div>
        <div className="text-slate-400 font-medium relative z-10">out of 100</div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-slate-100 mb-4">Factors:</h3>
        <ul className="space-y-3">
          {score.factors.map((factor, index) => (
            <li
              key={index}
              className={`flex items-start gap-3 p-4 rounded-xl border-l-4 transition-all hover:translate-x-1 ${
                factor.impact === 'positive'
                  ? 'bg-green-500/10 border-green-500'
                  : factor.impact === 'negative'
                  ? 'bg-red-500/10 border-red-500'
                  : 'bg-slate-500/10 border-slate-500'
              } border border-slate-700/50`}
            >
              <span className="text-xl flex-shrink-0 filter drop-shadow-md">
                {factor.impact === 'positive' ? '✓' : factor.impact === 'negative' ? '✗' : '○'}
              </span>
              <div className="flex-1">
                <strong className="block text-slate-100 font-semibold mb-1">{factor.name}</strong>
                <span className="text-sm text-slate-400 leading-relaxed">{factor.description}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
