export interface SimulationRequest {
  contractAddress: string;
  functionName: string;
  args: any[];
  senderAddress: string;
  role?: 'admin' | 'user' | 'attacker' | 'random';
}

export interface SimulationResult {
  success: boolean;
  transactionHash?: string;
  gasUsed: number;
  gasLimit: number;
  errors: ErrorInfo[];
  abortCode?: number;
  stateBefore: AccountState;
  stateAfter: AccountState;
  executionTrace: ExecutionStep[];
  timeline: TimelineStep[];
}

export interface ErrorInfo {
  code: number;
  message: string;
  location?: string;
  plainEnglish?: string;
}

export interface AccountState {
  address: string;
  balance: number;
  resources: Resource[];
  modules: string[];
}

export interface Resource {
  type: string;
  data: Record<string, any>;
}

export interface ExecutionStep {
  step: number;
  operation: string;
  details: Record<string, any>;
  gasUsed: number;
}

export interface TimelineStep {
  phase: 'input' | 'execution' | 'result';
  timestamp: number;
  description: string;
  data?: any;
}

export interface GasInfo {
  gasUsed: number;
  gasLimit: number;
  gasRemaining: number;
  gasPercentage: number;
  warnings: string[];
}

export interface StateChange {
  account: string;
  balanceChange: number;
  resourcesAdded: Resource[];
  resourcesRemoved: Resource[];
  resourcesModified: ResourceChange[];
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
  score: number; // 0-100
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
