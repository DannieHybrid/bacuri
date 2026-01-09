import { GasInfo, StateChange, SecurityIssue, SafetyScore, SafetyFactor } from '../types';

interface SafetyScoreInput {
  gasInfo: GasInfo;
  stateChanges: StateChange[];
  securityIssues: SecurityIssue[];
  errors: any[];
}

/**
 * Safety Score Calculator
 * Aggregates simulation results into Safe/Warning/Dangerous categories
 */
class SafetyScorer {
  /**
   * Calculate safety score from all analysis results
   */
  async calculate(input: SafetyScoreInput): Promise<SafetyScore> {
    const factors: SafetyFactor[] = [];
    let score = 100; // Start with perfect score

    // Factor 1: Gas usage
    if (input.gasInfo.gasPercentage > 90) {
      score -= 30;
      factors.push({
        name: 'High Gas Usage',
        impact: 'negative',
        description: `Gas usage is ${input.gasInfo.gasPercentage.toFixed(1)}% of limit. Transaction may fail.`,
      });
    } else if (input.gasInfo.gasPercentage > 70) {
      score -= 15;
      factors.push({
        name: 'Moderate Gas Usage',
        impact: 'negative',
        description: `Gas usage is ${input.gasInfo.gasPercentage.toFixed(1)}% of limit. Consider optimization.`,
      });
    } else {
      factors.push({
        name: 'Reasonable Gas Usage',
        impact: 'positive',
        description: `Gas usage is ${input.gasInfo.gasPercentage.toFixed(1)}% of limit.`,
      });
    }

    // Factor 2: Security issues
    const criticalIssues = input.securityIssues.filter(i => i.severity === 'critical');
    const highIssues = input.securityIssues.filter(i => i.severity === 'high');
    const mediumIssues = input.securityIssues.filter(i => i.severity === 'medium');

    if (criticalIssues.length > 0) {
      score -= 50;
      factors.push({
        name: 'Critical Security Issues',
        impact: 'negative',
        description: `${criticalIssues.length} critical security issue(s) found.`,
      });
    }

    if (highIssues.length > 0) {
      score -= 25;
      factors.push({
        name: 'High Severity Issues',
        impact: 'negative',
        description: `${highIssues.length} high severity issue(s) found.`,
      });
    }

    if (mediumIssues.length > 0) {
      score -= 10;
      factors.push({
        name: 'Medium Severity Issues',
        impact: 'negative',
        description: `${mediumIssues.length} medium severity issue(s) found.`,
      });
    }

    if (input.securityIssues.length === 0) {
      factors.push({
        name: 'No Security Issues',
        impact: 'positive',
        description: 'No security issues detected.',
      });
    }

    // Factor 3: Errors
    if (input.errors.length > 0) {
      score -= 40;
      factors.push({
        name: 'Execution Errors',
        impact: 'negative',
        description: `${input.errors.length} error(s) occurred during execution.`,
      });
    } else {
      factors.push({
        name: 'No Execution Errors',
        impact: 'positive',
        description: 'Transaction executed without errors.',
      });
    }

    // Factor 4: Unexpected state changes
    const unexpectedChanges = input.stateChanges.filter(change => 
      Math.abs(change.balanceChange) > 1000000 || // Large balance change
      change.resourcesRemoved.length > 0 // Resources removed
    );

    if (unexpectedChanges.length > 0) {
      score -= 20;
      factors.push({
        name: 'Significant State Changes',
        impact: 'negative',
        description: 'Transaction causes significant state changes. Review carefully.',
      });
    }

    // Clamp score between 0 and 100
    score = Math.max(0, Math.min(100, score));

    // Determine level
    let level: 'safe' | 'warning' | 'dangerous';
    if (score >= 80) {
      level = 'safe';
    } else if (score >= 50) {
      level = 'warning';
    } else {
      level = 'dangerous';
    }

    return {
      level,
      score: Math.round(score),
      factors,
    };
  }
}

export const safetyScorer = new SafetyScorer();
