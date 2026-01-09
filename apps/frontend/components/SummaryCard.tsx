'use client';

import { SimulationResult } from '@/types';

interface SummaryCardProps {
  result: SimulationResult;
}

export default function SummaryCard({ result }: SummaryCardProps) {
  const { explanation, gas, stateChanges, security } = result;

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl relative overflow-hidden transition-all duration-300 hover:border-purple-500/40 hover:-translate-y-1">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-indigo-600"></div>
      
      <h2 className="text-2xl font-bold mb-6 text-slate-100">What Changed?</h2>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-200 mb-2">Summary</h3>
          <p className="text-slate-300 leading-relaxed">{explanation.summary}</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-200 mb-3">Gas Usage</h3>
          <div className="space-y-2">
            <div className="w-full h-6 bg-slate-900/50 rounded-full overflow-hidden border border-slate-700/50">
              <div
                className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 transition-all duration-500"
                style={{ width: `${Math.min(gas.gasPercentage, 100)}%` }}
              />
            </div>
            <div className="text-sm font-mono text-slate-400">
              {gas.gasUsed.toLocaleString()} / {gas.gasLimit.toLocaleString()} ({gas.gasPercentage.toFixed(1)}%)
            </div>
            {gas.warnings.length > 0 && (
              <div className="space-y-2 mt-3">
                {gas.warnings.map((warning, i) => (
                  <div key={i} className="p-3 bg-yellow-500/10 border-l-4 border-yellow-500 rounded-lg text-yellow-300 text-sm font-medium border border-yellow-500/30">
                    ⚠️ {warning}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-200 mb-3">State Changes</h3>
          {stateChanges.length === 0 ? (
            <p className="text-green-400 italic font-medium">No state changes detected</p>
          ) : (
            <div className="space-y-4">
              {stateChanges.map((change, i) => (
                <div key={i} className="p-4 bg-slate-900/50 rounded-xl border-l-4 border-purple-500 border border-slate-700/50 transition-all hover:translate-x-1">
                  <strong className="block text-slate-100 font-semibold mb-2">Account: {change.account}</strong>
                  {change.balanceChange !== 0 && (
                    <div className="text-sm text-slate-300 mb-1">
                      Balance: {change.balanceChange > 0 ? '+' : ''}
                      {change.balanceChange.toLocaleString()}
                    </div>
                  )}
                  {change.resourcesAdded.length > 0 && (
                    <div className="text-sm text-green-400 mb-1">
                      +{change.resourcesAdded.length} resource(s) added
                    </div>
                  )}
                  {change.resourcesRemoved.length > 0 && (
                    <div className="text-sm text-red-400 mb-1">
                      -{change.resourcesRemoved.length} resource(s) removed
                    </div>
                  )}
                  {change.resourcesModified.length > 0 && (
                    <div className="text-sm text-yellow-400">
                      {change.resourcesModified.length} resource(s) modified
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-200 mb-3">Security Issues</h3>
          {security.length === 0 ? (
            <p className="text-green-400 italic font-medium">✅ No security issues detected</p>
          ) : (
            <div className="space-y-3">
              {security.map((issue, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl border-l-4 transition-all hover:translate-x-1 ${
                    issue.severity === 'critical'
                      ? 'bg-red-500/15 border-red-500'
                      : issue.severity === 'high'
                      ? 'bg-red-500/12 border-red-500'
                      : issue.severity === 'medium'
                      ? 'bg-yellow-500/12 border-yellow-500'
                      : 'bg-blue-500/12 border-blue-500'
                  } border border-slate-700/50`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <strong className="text-slate-100 font-semibold">{issue.type}</strong>
                    <span
                      className={`px-2 py-1 rounded-md text-xs font-bold uppercase ${
                        issue.severity === 'critical'
                          ? 'bg-red-500 text-white'
                          : issue.severity === 'high'
                          ? 'bg-red-500 text-white'
                          : issue.severity === 'medium'
                          ? 'bg-yellow-500 text-white'
                          : 'bg-blue-500 text-white'
                      }`}
                    >
                      {issue.severity}
                    </span>
                  </div>
                  <p className="text-slate-300 text-sm mb-2 leading-relaxed">{issue.description}</p>
                  {issue.recommendation && (
                    <p className="mt-2 p-2 bg-black/20 rounded-lg text-sm text-slate-200 border border-slate-700/50 font-medium">
                      💡 {issue.recommendation}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
