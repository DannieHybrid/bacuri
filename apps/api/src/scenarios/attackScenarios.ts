import { SimulationRequest } from '../types';

export interface AttackScenario {
  id: string;
  name: string;
  description: string;
  category: 'unauthorized_mint' | 'resource_loss' | 'access_control' | 'reentrancy';
  request: SimulationRequest;
  expectedIssues: string[];
}

/**
 * Preset Attack Scenarios
 * Hard-coded examples of malicious transactions
 */
export function getAttackScenarios(): AttackScenario[] {
  return [
    {
      id: 'unauthorized-mint-1',
      name: 'Unauthorized Token Minting',
      description: 'Attempts to mint tokens without proper authorization',
      category: 'unauthorized_mint',
      request: {
        contractAddress: '0x1::coin',
        functionName: 'mint',
        args: ['0x123', 1000000],
        senderAddress: '0xattacker',
        role: 'attacker',
      },
      expectedIssues: [
        'Access control violation',
        'Unauthorized mint operation',
      ],
    },
    {
      id: 'resource-loss-1',
      name: 'Resource Loss Attack',
      description: 'Attempts to transfer resources to a non-existent account',
      category: 'resource_loss',
      request: {
        contractAddress: '0x1::resource',
        functionName: 'transfer',
        args: ['0x0000000000000000000000000000000000000000000000000000000000000000', 'MyResource'],
        senderAddress: '0xuser',
        role: 'user',
      },
      expectedIssues: [
        'Resource may be lost',
        'Invalid recipient address',
      ],
    },
    {
      id: 'access-control-1',
      name: 'Admin Function Access',
      description: 'Regular user attempts to call admin-only function',
      category: 'access_control',
      request: {
        contractAddress: '0x1::admin',
        functionName: 'set_admin',
        args: ['0xattacker'],
        senderAddress: '0xuser',
        role: 'user',
      },
      expectedIssues: [
        'Access control violation',
        'Unauthorized admin operation',
      ],
    },
    {
      id: 'capability-leak-1',
      name: 'Capability Leak',
      description: 'Attempts to store capability in public storage',
      category: 'access_control',
      request: {
        contractAddress: '0x1::vault',
        functionName: 'store_capability',
        args: ['AdminCapability'],
        senderAddress: '0xuser',
        role: 'user',
      },
      expectedIssues: [
        'Potential capability leak',
        'Security-sensitive data exposure',
      ],
    },
    {
      id: 'reentrancy-1',
      name: 'Reentrancy Attack Pattern',
      description: 'Transaction with external call before state update',
      category: 'reentrancy',
      request: {
        contractAddress: '0x1::vault',
        functionName: 'withdraw',
        args: [1000],
        senderAddress: '0xattacker',
        role: 'attacker',
      },
      expectedIssues: [
        'Potential reentrancy vulnerability',
        'State update after external call',
      ],
    },
    {
      id: 'drop-misuse-1',
      name: 'Improper Resource Drop',
      description: 'Attempts to drop a resource that should be preserved',
      category: 'resource_loss',
      request: {
        contractAddress: '0x1::treasury',
        functionName: 'drop_resource',
        args: ['TreasuryCapability'],
        senderAddress: '0xuser',
        role: 'user',
      },
      expectedIssues: [
        'Critical resource destruction',
        'Capability loss',
      ],
    },
  ];
}
