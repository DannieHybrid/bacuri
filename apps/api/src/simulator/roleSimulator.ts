import { SimulationRequest } from '../types';

/**
 * Role/Attacker Simulation Toggle
 * Allows simulation from different account perspectives
 */
class RoleSimulator {
  /**
   * Modify request based on role
   */
  async simulateWithRole(
    request: SimulationRequest,
    role: 'admin' | 'user' | 'attacker' | 'random'
  ): Promise<SimulationRequest> {
    const modifiedRequest = { ...request };

    switch (role) {
      case 'admin':
        // Use admin address with admin capabilities
        modifiedRequest.senderAddress = this.getAdminAddress();
        break;
        
      case 'user':
        // Use regular user address
        modifiedRequest.senderAddress = this.getUserAddress();
        break;
        
      case 'attacker':
        // Use attacker address (no special permissions)
        modifiedRequest.senderAddress = this.getAttackerAddress();
        break;
        
      case 'random':
        // Use random address
        modifiedRequest.senderAddress = this.getRandomAddress();
        break;
    }

    return modifiedRequest;
  }

  /**
   * Get admin address (placeholder - should be configurable)
   */
  private getAdminAddress(): string {
    // In production, this would come from config or be passed in
    return '0x1'; // Default admin address
  }

  /**
   * Get user address (placeholder)
   */
  private getUserAddress(): string {
    return '0x' + '0'.repeat(62) + '1';
  }

  /**
   * Get attacker address (placeholder)
   */
  private getAttackerAddress(): string {
    return '0x' + '0'.repeat(62) + '2';
  }

  /**
   * Get random address (placeholder)
   */
  private getRandomAddress(): string {
    // Generate a random address for testing
    const randomHex = Array.from({ length: 64 }, () => 
      Math.floor(Math.random() * 16).toString(16)
    ).join('');
    return '0x' + randomHex;
  }
}

export const roleSimulator = new RoleSimulator();
