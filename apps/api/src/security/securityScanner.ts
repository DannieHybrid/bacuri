import { SimulationResult, SecurityIssue } from '../types';

/**
 * Move Security Scanner - heuristic checks for common vulnerabilities
 */
class SecurityScanner {
  /**
   * Scan transaction for security issues
   */
  async scan(result: SimulationResult): Promise<SecurityIssue[]> {
    const issues: SecurityIssue[] = [];

    // Check for access control violations
    issues.push(...this.checkAccessControl(result));

    // Check for drop/mint function misuse
    issues.push(...this.checkDropMintMisuse(result));

    // Check for capability leaks
    issues.push(...this.checkCapabilityLeaks(result));

    // Check for reentrancy patterns
    issues.push(...this.checkReentrancy(result));

    // Check for resource safety violations
    issues.push(...this.checkResourceSafety(result));

    return issues;
  }

  /**
   * Check for access control violations
   */
  private checkAccessControl(result: SimulationResult): SecurityIssue[] {
    const issues: SecurityIssue[] = [];

    // Heuristic: Check if transaction accesses protected resources without proper checks
    // This would analyze the execution trace for access patterns
    
    // Example check: If transaction modifies admin-only resources without admin capability
    const adminResources = result.stateAfter.resources.filter(r => 
      r.type.includes('Admin') || r.type.includes('Capability')
    );

    if (adminResources.length > 0) {
      // In a real implementation, we'd check if the sender has proper capabilities
      // For now, this is a placeholder
    }

    return issues;
  }

  /**
   * Check for drop/mint function misuse
   */
  private checkDropMintMisuse(result: SimulationResult): SecurityIssue[] {
    const issues: SecurityIssue[] = [];

    // Heuristic: Check execution trace for drop/mint operations
    const hasDrop = result.executionTrace.some(step => 
      step.operation.toLowerCase().includes('drop')
    );
    const hasMint = result.executionTrace.some(step => 
      step.operation.toLowerCase().includes('mint')
    );

    if (hasMint) {
      issues.push({
        severity: 'high',
        type: 'Mint Function Usage',
        description: 'Transaction uses mint function. Ensure proper access control and supply limits are enforced.',
        recommendation: 'Verify that minting requires appropriate capabilities and respects supply constraints.',
      });
    }

    if (hasDrop) {
      issues.push({
        severity: 'medium',
        type: 'Drop Function Usage',
        description: 'Transaction uses drop function. Ensure resources are properly destroyed and not leaked.',
        recommendation: 'Verify that drop is only called on resources that should be destroyed.',
      });
    }

    return issues;
  }

  /**
   * Check for capability leaks
   */
  private checkCapabilityLeaks(result: SimulationResult): SecurityIssue[] {
    const issues: SecurityIssue[] = [];

    // Heuristic: Check if capabilities are stored in public storage or transferred incorrectly
    const capabilityResources = result.stateAfter.resources.filter(r => 
      r.type.includes('Capability') || r.type.includes('SignerCapability')
    );

    if (capabilityResources.length > result.stateBefore.resources.filter(r => 
      r.type.includes('Capability') || r.type.includes('SignerCapability')
    ).length) {
      issues.push({
        severity: 'critical',
        type: 'Potential Capability Leak',
        description: 'New capabilities detected after transaction. Ensure capabilities are not leaked to unauthorized accounts.',
        recommendation: 'Review capability creation and transfer logic. Capabilities should be tightly controlled.',
      });
    }

    return issues;
  }

  /**
   * Check for reentrancy patterns
   */
  private checkReentrancy(result: SimulationResult): SecurityIssue[] {
    const issues: SecurityIssue[] = [];

    // Heuristic: Check for external calls before state updates
    // This is simplified - real analysis would need deeper execution trace analysis
    
    const externalCalls = result.executionTrace.filter(step => 
      step.operation.includes('call') || step.operation.includes('transfer')
    );

    if (externalCalls.length > 0) {
      issues.push({
        severity: 'medium',
        type: 'Potential Reentrancy',
        description: 'Transaction contains external calls. Ensure state is updated before external calls (checks-effects-interactions pattern).',
        recommendation: 'Follow the checks-effects-interactions pattern: validate, update state, then make external calls.',
      });
    }

    return issues;
  }

  /**
   * Check for resource safety violations
   */
  private checkResourceSafety(result: SimulationResult): SecurityIssue[] {
    const issues: SecurityIssue[] = [];

    // Heuristic: Check for resources that are moved but not properly handled
    const resourcesLost = this.findRemovedResources(result).filter(r => 
      !result.executionTrace.some(step => 
        step.operation.includes('destroy') || step.operation.includes('drop')
      )
    );

    if (resourcesLost.length > 0) {
      issues.push({
        severity: 'high',
        type: 'Resource Loss',
        description: 'Resources were removed but not properly destroyed. This may indicate resource leaks.',
        recommendation: 'Ensure all resources are either transferred or properly destroyed.',
      });
    }

    return issues;
  }

  private findRemovedResources(result: SimulationResult) {
    const beforeTypes = new Set(result.stateBefore.resources.map(r => r.type));
    return result.stateBefore.resources.filter(r => 
      !result.stateAfter.resources.some(after => after.type === r.type)
    );
  }
}

export const securityScanner = new SecurityScanner();
