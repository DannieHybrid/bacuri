import { useState } from 'react';
import { SimulationRequest } from '../types';
import './ContractForm.css';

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
    <div className="contract-form-card">
      <h2>📝 Transaction Simulation</h2>
      <form onSubmit={handleSubmit} className="contract-form">
        <div className="form-group">
          <label htmlFor="contractAddress">Contract Address</label>
          <input
            id="contractAddress"
            type="text"
            value={contractAddress}
            onChange={(e) => setContractAddress(e.target.value)}
            placeholder="0x1::coin"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="functionName">Function Name</label>
          <input
            id="functionName"
            type="text"
            value={functionName}
            onChange={(e) => setFunctionName(e.target.value)}
            placeholder="transfer"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="senderAddress">Sender Address</label>
          <input
            id="senderAddress"
            type="text"
            value={senderAddress}
            onChange={(e) => setSenderAddress(e.target.value)}
            placeholder="0x1 (optional, defaults to 0x1)"
          />
        </div>

        <div className="form-group">
          <label htmlFor="role">Simulation Role</label>
          <select
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value as any)}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="attacker">Attacker</option>
            <option value="random">Random Address</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="args">Arguments (JSON Array)</label>
          <textarea
            id="args"
            value={args}
            onChange={(e) => setArgs(e.target.value)}
            placeholder='["0x123", 1000]'
            rows={4}
            required
          />
          <small>Enter function arguments as a JSON array, e.g., ["0x123", 1000]</small>
        </div>

        <button type="submit" disabled={loading} className="submit-button">
          {loading ? '🔄 Simulating...' : '🚀 Simulate Transaction'}
        </button>
      </form>
    </div>
  );
}
