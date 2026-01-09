# Example Move Contracts

These are example Move contracts for testing the transaction simulator.

## SimpleCoin.move

A basic coin contract with:
- Mint functionality (requires MintCapability)
- Transfer functionality
- Balance queries

### Usage

1. Deploy the contract to Movement Network
2. Initialize with an admin account
3. Use the simulator to test:
   - Minting coins (as admin)
   - Transferring coins
   - Attempting unauthorized operations (as attacker)

### Test Scenarios

- **Authorized Mint**: Admin mints coins → Should succeed
- **Unauthorized Mint**: Regular user tries to mint → Should fail with access control error
- **Transfer**: User transfers coins → Should succeed and update balances
- **Insufficient Balance**: User tries to transfer more than they have → Should fail
