import { SimulationResult, GasInfo } from '../types';

/**
 * Gas tracking and error reporting with plain English translations
 */
class GasReporter {
  /**
   * Analyze gas usage and generate report
   */
  async analyze(result: SimulationResult): Promise<GasInfo> {
    const gasPercentage = (result.gasUsed / result.gasLimit) * 100;
    const warnings: string[] = [];

    // Generate warnings based on gas usage
    if (gasPercentage > 90) {
      warnings.push('Gas usage is very high (>90%). Transaction may fail if gas prices increase.');
    } else if (gasPercentage > 70) {
      warnings.push('Gas usage is high (>70%). Consider optimizing the transaction.');
    }

    if (result.gasUsed > result.gasLimit) {
      warnings.push('Transaction would fail: gas used exceeds gas limit.');
    }

    return {
      gasUsed: result.gasUsed,
      gasLimit: result.gasLimit,
      gasRemaining: result.gasLimit - result.gasUsed,
      gasPercentage: Math.round(gasPercentage * 100) / 100,
      warnings,
    };
  }

  /**
   * Translate Move error codes to plain English
   */
  translateError(code: number, location?: string): string {
    const errorMessages: Record<number, string> = {
      1: 'An assertion failed. The transaction attempted an operation that violated a contract invariant.',
      2: 'An arithmetic operation overflowed or underflowed.',
      3: 'An out-of-bounds index was accessed.',
      4: 'A vector operation failed (e.g., empty vector).',
      5: 'A table operation failed (e.g., key not found).',
      6: 'An invalid table key was used.',
      7: 'A resource was not found.',
      8: 'A resource already exists.',
      9: 'An invalid argument was provided.',
      10: 'An invalid state was encountered.',
      11: 'A module or script was not found.',
      12: 'A function was not found.',
      13: 'An invalid function argument was provided.',
      14: 'An invalid module was encountered.',
      15: 'A serialization error occurred.',
      16: 'A deserialization error occurred.',
      17: 'An invalid state transition occurred.',
      18: 'A resource was moved out of scope.',
      19: 'A resource was used after being moved.',
      20: 'A resource was used after being destroyed.',
    };

    const baseMessage = errorMessages[code] || `Error code ${code}: Unknown error occurred.`;
    
    if (location) {
      return `${baseMessage} Location: ${location}`;
    }
    
    return baseMessage;
  }
}

export const gasReporter = new GasReporter();
