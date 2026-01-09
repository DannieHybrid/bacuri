'use client';

import { useState } from 'react';
import { SimulationRequest } from '@/types';

interface ContractFormProps {
  onSimulate: (request: SimulationRequest) => Promise<void>;
  loading: boolean;
}

export default function ContractForm({ onSimulate, loading }: ContractFormProps) {
  const [contractAddress, setContractAddress] = useState('');
  const [functionName, setFunctionName] = useState('');
  const [senderAddress, setSenderAddress] = useState('');
  const [role, setRole] = useState<'admin' | 'user' | 'attacker' | 'random'>('user');
  const [args, setArgs] = useState<string>('[]');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let parsedArgs: any[] = [];
    try {
      parsedArgs = JSON.parse(args);
    } catch (error) {
      alert('Invalid JSON in arguments. Please use valid JSON array format.');
      return;
    }

    await onSimulate({
      contractAddress,
      functionName,
      args: parsedArgs,
      senderAddress: senderAddress || '0x1',
      role,
    });
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl relative overflow-hidden transition-all duration-300 hover:border-purple-500/40 hover:-translate-y-1">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-indigo-600"></div>
      
      <h2 className="text-2xl font-bold mb-6 text-slate-100 flex items-center gap-2">
        Transaction Simulation
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="contractAddress" className="block text-sm font-semibold text-slate-300 mb-2">
            Contract Address
          </label>
          <input
            id="contractAddress"
            type="text"
            value={contractAddress}
            onChange={(e) => setContractAddress(e.target.value)}
            placeholder="0x1::coin"
            required
            className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all"
          />
        </div>

        <div>
          <label htmlFor="functionName" className="block text-sm font-semibold text-slate-300 mb-2">
            Function Name
          </label>
          <input
            id="functionName"
            type="text"
            value={functionName}
            onChange={(e) => setFunctionName(e.target.value)}
            placeholder="transfer"
            required
            className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all"
          />
        </div>

        <div>
          <label htmlFor="senderAddress" className="block text-sm font-semibold text-slate-300 mb-2">
            Sender Address
          </label>
          <input
            id="senderAddress"
            type="text"
            value={senderAddress}
            onChange={(e) => setSenderAddress(e.target.value)}
            placeholder="0x1 (optional, defaults to 0x1)"
            className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all"
          />
        </div>

        <div>
          <label htmlFor="role" className="block text-sm font-semibold text-slate-300 mb-2">
            Simulation Role
          </label>
          <select
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value as any)}
            className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-slate-100 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all appearance-none cursor-pointer bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%3E%3Cpath%20fill%3D%22%23a1a1aa%22%20d%3D%22M6%209L1%204h10z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_1rem_center] pr-10"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="attacker">Attacker</option>
            <option value="random">Random Address</option>
          </select>
        </div>

        <div>
          <label htmlFor="args" className="block text-sm font-semibold text-slate-300 mb-2">
            Arguments (JSON Array)
          </label>
          <textarea
            id="args"
            value={args}
            onChange={(e) => setArgs(e.target.value)}
            placeholder='["0x123", 1000]'
            rows={4}
            required
            className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all font-mono resize-y"
          />
          <small className="text-xs text-slate-500 mt-2 block">
            Enter function arguments as a JSON array, e.g., ["0x123", 1000]
          </small>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 px-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden group"
        >
          <span className="relative z-10">
            {loading ? '🔄 Simulating...' : '🚀 Simulate Transaction'}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
        </button>
      </form>
    </div>
  );
}
