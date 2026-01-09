import { SimulationResult, StateChange, ResourceChange } from '../types';

/**
 * State change analyzer - captures and diffs before/after account states
 */
class StateAnalyzer {
  /**
   * Analyze state changes between before and after
   */
  async analyze(result: SimulationResult): Promise<StateChange[]> {
    const changes: StateChange[] = [];

    // Analyze balance changes
    const balanceChange = result.stateAfter.balance - result.stateBefore.balance;
    
    if (balanceChange !== 0 || this.hasResourceChanges(result)) {
      const accountChange: StateChange = {
        account: result.stateBefore.address,
        balanceChange,
        resourcesAdded: this.findAddedResources(result),
        resourcesRemoved: this.findRemovedResources(result),
        resourcesModified: this.findModifiedResources(result),
      };
      
      changes.push(accountChange);
    }

    // Check for changes in other accounts (if transaction affects multiple accounts)
    // This would require tracking all accounts affected during execution
    
    return changes;
  }

  /**
   * Check if there are any resource changes
   */
  private hasResourceChanges(result: SimulationResult): boolean {
    const beforeTypes = new Set(result.stateBefore.resources.map(r => r.type));
    const afterTypes = new Set(result.stateAfter.resources.map(r => r.type));
    
    if (beforeTypes.size !== afterTypes.size) {
      return true;
    }
    
    for (const type of beforeTypes) {
      if (!afterTypes.has(type)) {
        return true;
      }
    }
    
    // Check for modifications
    for (const beforeResource of result.stateBefore.resources) {
      const afterResource = result.stateAfter.resources.find(
        r => r.type === beforeResource.type
      );
      
      if (!afterResource || JSON.stringify(beforeResource.data) !== JSON.stringify(afterResource.data)) {
        return true;
      }
    }
    
    return false;
  }

  /**
   * Find resources that were added
   */
  private findAddedResources(result: SimulationResult) {
    const beforeTypes = new Set(result.stateBefore.resources.map(r => r.type));
    return result.stateAfter.resources.filter(r => !beforeTypes.has(r.type));
  }

  /**
   * Find resources that were removed
   */
  private findRemovedResources(result: SimulationResult) {
    const afterTypes = new Set(result.stateAfter.resources.map(r => r.type));
    return result.stateBefore.resources.filter(r => !afterTypes.has(r.type));
  }

  /**
   * Find resources that were modified
   */
  private findModifiedResources(result: SimulationResult): ResourceChange[] {
    const modified: ResourceChange[] = [];
    
    for (const beforeResource of result.stateBefore.resources) {
      const afterResource = result.stateAfter.resources.find(
        r => r.type === beforeResource.type
      );
      
      if (afterResource && JSON.stringify(beforeResource.data) !== JSON.stringify(afterResource.data)) {
        modified.push({
          type: beforeResource.type,
          before: beforeResource.data,
          after: afterResource.data,
        });
      }
    }
    
    return modified;
  }
}

export const stateAnalyzer = new StateAnalyzer();
