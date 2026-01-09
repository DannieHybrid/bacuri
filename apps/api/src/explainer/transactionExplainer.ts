import { SimulationResult, Explanation } from '../types';

/**
 * Transaction Explainability Layer
 * Generates plain English descriptions of transaction behavior
 */
class TransactionExplainer {
  /**
   * Explain a simulation result
   */
  async explain(result: SimulationResult): Promise<Explanation> {
    const summary = this.generateSummary(result);
    const steps = this.generateSteps(result);
    const securityNotes = this.generateSecurityNotes(result);
    const gasNotes = this.generateGasNotes(result);

    return {
      summary,
      steps,
      securityNotes,
      gasNotes,
    };
  }

  /**
   * Explain a transaction (without full simulation result)
   */
  async explainTransaction(transaction: {
    contractAddress: string;
    functionName: string;
    args: any[];
  }): Promise<Explanation> {
    return {
      summary: `This transaction calls the function "${transaction.functionName}" on contract ${transaction.contractAddress} with ${transaction.args.length} argument(s).`,
      steps: [
        `Prepare transaction to call ${transaction.functionName}`,
        `Validate input arguments`,
        `Execute function logic`,
        `Update blockchain state`,
        `Return execution result`,
      ],
      securityNotes: [
        'Review the contract code to understand what this function does.',
        'Ensure you trust the contract address.',
        'Verify the function arguments are correct.',
      ],
      gasNotes: [
        'Gas cost will depend on the complexity of the function.',
        'Check gas estimates before signing.',
      ],
    };
  }

  /**
   * Generate summary
   */
  private generateSummary(result: SimulationResult): string {
    if (!result.success) {
      return `This transaction would fail. ${result.errors.length > 0 ? result.errors[0].plainEnglish || result.errors[0].message : 'An error occurred during execution.'}`;
    }

    const balanceChange = result.stateAfter.balance - result.stateBefore.balance;
    const resourceChanges = result.stateAfter.resources.length - result.stateBefore.resources.length;

    let summary = 'This transaction executed successfully. ';
    
    if (balanceChange !== 0) {
      if (balanceChange > 0) {
        summary += `It increases the account balance by ${balanceChange}. `;
      } else {
        summary += `It decreases the account balance by ${Math.abs(balanceChange)}. `;
      }
    }

    if (resourceChanges !== 0) {
      if (resourceChanges > 0) {
        summary += `It adds ${resourceChanges} resource(s) to the account. `;
      } else {
        summary += `It removes ${Math.abs(resourceChanges)} resource(s) from the account. `;
      }
    }

    summary += `Gas used: ${result.gasUsed} out of ${result.gasLimit} (${((result.gasUsed / result.gasLimit) * 100).toFixed(1)}%).`;

    return summary;
  }

  /**
   * Generate step-by-step explanation
   */
  private generateSteps(result: SimulationResult): string[] {
    const steps: string[] = [];

    steps.push('Transaction input received and validated');
    steps.push('Initial account state captured');

    if (result.executionTrace.length > 0) {
      result.executionTrace.forEach((step, index) => {
        steps.push(`Step ${index + 1}: ${step.operation}`);
      });
    } else {
      steps.push('Transaction executed in MoveVM');
    }

    steps.push('Final account state captured');
    
    if (result.success) {
      steps.push('Transaction completed successfully');
    } else {
      steps.push('Transaction failed during execution');
    }

    return steps;
  }

  /**
   * Generate security notes
   */
  private generateSecurityNotes(result: SimulationResult): string[] {
    const notes: string[] = [];

    if (result.errors.length > 0) {
      notes.push('Transaction contains errors that should be resolved before execution.');
    }

    const balanceChange = result.stateAfter.balance - result.stateBefore.balance;
    if (Math.abs(balanceChange) > 1000000) {
      notes.push('This transaction causes a large balance change. Verify this is intentional.');
    }

    const resourcesRemoved = result.stateBefore.resources.filter(before => 
      !result.stateAfter.resources.some(after => after.type === before.type)
    );

    if (resourcesRemoved.length > 0) {
      notes.push(`${resourcesRemoved.length} resource(s) will be removed. Ensure this is expected.`);
    }

    return notes;
  }

  /**
   * Generate gas notes
   */
  private generateGasNotes(result: SimulationResult): string[] {
    const notes: string[] = [];
    const gasPercentage = (result.gasUsed / result.gasLimit) * 100;

    if (gasPercentage > 90) {
      notes.push('⚠️ WARNING: Gas usage is very high. Transaction may fail if gas prices increase.');
    } else if (gasPercentage > 70) {
      notes.push('⚠️ Gas usage is high. Consider optimizing the transaction.');
    } else {
      notes.push('✓ Gas usage is within reasonable limits.');
    }

    notes.push(`Gas used: ${result.gasUsed} / ${result.gasLimit} (${gasPercentage.toFixed(1)}%)`);

    return notes;
  }
}

export const transactionExplainer = new TransactionExplainer();
