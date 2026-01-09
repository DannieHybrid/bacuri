'use client';

import { StateChange } from '@/types';

interface ResourceInventoryProps {
  stateChanges: StateChange[];
}

export default function ResourceInventory({ stateChanges }: ResourceInventoryProps) {
  if (stateChanges.length === 0) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-indigo-600"></div>
        <h2 className="text-2xl font-bold mb-4 text-slate-100">Resource Inventory</h2>
        <p className="text-slate-400 italic text-center py-8">No resource changes detected</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl relative overflow-hidden transition-all duration-300 hover:border-purple-500/40 hover:-translate-y-1">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-indigo-600"></div>
      
      <h2 className="text-2xl font-bold mb-6 text-slate-100">Resource Inventory</h2>
      
      <div className="space-y-6">
        {stateChanges.map((change, i) => (
          <div key={i} className="p-5 bg-slate-900/50 rounded-xl border-l-5 border-purple-500 border border-slate-700/50 transition-all hover:translate-x-1">
            <h3 className="text-lg font-bold text-slate-100 mb-4">Account: {change.account}</h3>

            {change.resourcesAdded.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-slate-300 mb-3">➕ Added Resources</h4>
                <div className="space-y-3">
                  {change.resourcesAdded.map((resource, j) => (
                    <div key={j} className="p-4 bg-green-500/10 rounded-xl border-l-4 border-green-500 border border-slate-700/50">
                      <strong className="block text-slate-100 font-mono text-sm mb-2">{resource.type}</strong>
                      <pre className="text-xs text-slate-300 p-3 bg-black/30 rounded-lg border border-slate-700/50 overflow-x-auto font-mono">
                        {JSON.stringify(resource.data, null, 2)}
                      </pre>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {change.resourcesRemoved.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-slate-300 mb-3">➖ Removed Resources</h4>
                <div className="space-y-3">
                  {change.resourcesRemoved.map((resource, j) => (
                    <div key={j} className="p-4 bg-red-500/10 rounded-xl border-l-4 border-red-500 border border-slate-700/50">
                      <strong className="block text-slate-100 font-mono text-sm mb-2">{resource.type}</strong>
                      <pre className="text-xs text-slate-300 p-3 bg-black/30 rounded-lg border border-slate-700/50 overflow-x-auto font-mono">
                        {JSON.stringify(resource.data, null, 2)}
                      </pre>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {change.resourcesModified.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-slate-300 mb-3">🔄 Modified Resources</h4>
                <div className="space-y-3">
                  {change.resourcesModified.map((resource, j) => (
                    <div key={j} className="p-4 bg-yellow-500/10 rounded-xl border-l-4 border-yellow-500 border border-slate-700/50">
                      <strong className="block text-slate-100 font-mono text-sm mb-3">{resource.type}</strong>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/30">
                          <span className="block text-xs font-semibold text-red-400 mb-2">Before:</span>
                          <pre className="text-xs text-slate-300 overflow-x-auto font-mono">
                            {JSON.stringify(resource.before, null, 2)}
                          </pre>
                        </div>
                        <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/30">
                          <span className="block text-xs font-semibold text-green-400 mb-2">After:</span>
                          <pre className="text-xs text-slate-300 overflow-x-auto font-mono">
                            {JSON.stringify(resource.after, null, 2)}
                          </pre>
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
