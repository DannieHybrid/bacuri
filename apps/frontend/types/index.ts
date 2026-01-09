export interface SimulationRequest {
  contractAddress: string;
  functionName: string;
  args: any[];
  senderAddress: string;
  role?: 'admin' | 'user' | 'attacker' | 'random';
}

export interface SimulationResult {
  simulation: any;
  gas: {
    gasUsed: number;
    gasLimit: number;
    gasRemaining: number;
    gasPercentage: number;
    warnings: string[];
  };
  stateChanges: StateChange[];
  security: SecurityIssue[];
  safetyScore: SafetyScore;
  explanation: Explanation;
  timeline: TimelineStep[];
}

export interface StateChange {
  account: string;
  balanceChange: number;
  resourcesAdded: Resource[];
  resourcesRemoved: Resource[];
  resourcesModified: ResourceChange[];
}

export interface Resource {
  type: string;
  data: Record<string, any>;
}

export interface ResourceChange {
  type: string;
  before: Record<string, any>;
  after: Record<string, any>;
}

export interface SecurityIssue {
  severity: 'low' | 'medium' | 'high' | 'critical';
  type: string;
  description: string;
  location?: string;
  recommendation?: string;
}

export interface SafetyScore {
  level: 'safe' | 'warning' | 'dangerous';
  score: number;
  factors: SafetyFactor[];
}

export interface SafetyFactor {
  name: string;
  impact: 'positive' | 'negative' | 'neutral';
  description: string;
}

export interface Explanation {
  summary: string;
  steps: string[];
  securityNotes: string[];
  gasNotes: string[];
}

export interface TimelineStep {
  phase: 'input' | 'execution' | 'result';
  timestamp: number;
  description: string;
  data?: any;
}

export interface AttackScenario {
  id: string;
  name: string;
  description: string;
  category: 'unauthorized_mint' | 'resource_loss' | 'access_control' | 'reentrancy';
  request: SimulationRequest;
  expectedIssues: string[];
}
