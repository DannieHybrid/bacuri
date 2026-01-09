'use client';

import { TimelineStep } from '@/types';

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
        return 'bg-blue-500';
      case 'execution':
        return 'bg-purple-500';
      case 'result':
        return 'bg-green-500';
      default:
        return 'bg-slate-500';
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl relative overflow-hidden transition-all duration-300 hover:border-purple-500/40 hover:-translate-y-1">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-indigo-600"></div>
      
      <h2 className="text-2xl font-bold mb-6 text-slate-100">Simulation Timeline</h2>
      
      <div className="relative pl-8">
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-700 rounded-full"></div>
        
        {timeline.map((step, index) => (
          <div key={index} className="relative mb-6 flex gap-4">
            <div
              className={`absolute -left-8 w-10 h-10 ${getPhaseColor(step.phase)} rounded-full flex items-center justify-center text-lg shadow-lg border-4 border-slate-800 z-10 transition-all duration-300 hover:scale-110`}
            >
              {getPhaseIcon(step.phase)}
            </div>
            
            <div className="flex-1 p-4 bg-slate-900/50 rounded-xl border-l-4 border-slate-700 border border-slate-700/50 transition-all hover:translate-x-1 hover:bg-slate-900/70">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  {step.phase}
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  {new Date(step.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-2">{step.description}</p>
              {step.data && (
                <details className="mt-2">
                  <summary className="cursor-pointer text-sm text-purple-400 font-semibold hover:text-purple-300 transition-colors">
                    View Details
                  </summary>
                  <pre className="mt-2 p-3 bg-black/30 rounded-lg text-xs text-slate-300 overflow-x-auto font-mono border border-slate-700/50">
                    {JSON.stringify(step.data, null, 2)}
                  </pre>
                </details>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
