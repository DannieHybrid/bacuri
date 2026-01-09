# Bacuri - Transaction Simulation Platform for Movement Network

A comprehensive transaction simulation platform for Movement Network with 12 features designed to help developers safely test and understand Move smart contracts before deployment.

## Features

### Core Features (5)

1. **Dry-Run Transaction Execution**
   - Execute Move transactions without committing to chain
   - Shows exactly what will happen before you sign
   - Foundation of all simulations

2. **Gas + Error Reporting**
   - Track gas consumption during simulation
   - Translate Move error codes to plain English
   - Show gas limit vs. gas used with warnings

3. **State Change Preview**
   - Capture account state before transaction
   - Show balance and resource changes after
   - Visual diff of what changed

4. **Simple UI for Move Smart Contracts**
   - Auto-generated forms from contract ABI
   - Type-safe inputs for all Move types
   - Remix-level developer experience

5. **Move Security Scanner**
   - Heuristic checks for access control violations
   - Detect misuse of drop/mint functions
   - Identify capability leaks and reentrancy patterns

### Add-On Features (7)

6. **Transaction Explainability Layer**
   - Generate plain-English descriptions
   - Step-by-step explanation of transaction behavior
   - Makes transactions accessible to non-developers

7. **Role/Attacker Simulation Toggle**
   - Test from admin/user/attacker perspectives
   - Demonstrate access control impact
   - Interactive security insights

8. **Before-You-Sign Safety Score**
   - Aggregate results into risk level: Safe/Warning/Dangerous
   - Quick decision insight for judges
   - Factors-based scoring system

9. **Resource Inventory View**
   - Table/graph visualization of accounts and resources
   - Before/after state comparison
   - Highlights Move-native resource model

10. **Simulation Replay Timeline**
    - Visualize transaction lifecycle: Input → Execution → Result
    - Step-by-step execution trace
    - Debugger-like experience

11. **Preset Attack Scenarios**
    - Hard-coded examples of malicious transactions
    - Unauthorized minting, resource loss, access control bypass
    - Storytelling tool for security demonstrations

12. **"What Changed?" Summary Card**
    - Single card showing simulation results
    - Resource changes, gas consumption, warnings
    - Quick-glance overview for judges

## Project Structure

```
bacuri/
├── apps/
│   ├── api/          # Node.js/TypeScript backend API
│   └── frontend/     # React + TypeScript frontend
├── contracts/        # Move smart contracts
├── crates/          # Rust crates (if needed)
└── sdk/
    └── typescript/   # TypeScript SDK for Movement Network
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Movement CLI installed

### Installation

```bash
npm install
```

### Development

```bash
# Install dependencies
npm install

# Run backend and frontend together
npm run dev

# Or run separately
cd apps/api && npm run dev    # Backend on http://localhost:3001
cd apps/frontend && npm run dev  # Frontend on http://localhost:3000
```

### Frontend

The frontend is built with Next.js 16 and Tailwind CSS, featuring:
- Modern dark theme UI
- Responsive design
- Smooth animations and transitions
- Professional gradient styling
- All 12 features with polished components

## Tech Stack

- **Backend**: Node.js + TypeScript (Express)
- **Frontend**: Next.js 16 + React + TypeScript + Tailwind CSS
- **Smart Contracts**: Move (Movement Network)
- **SDK**: TypeScript SDK for Movement Network integration

## License

MIT
