# Setup Guide

## Prerequisites

- Node.js 18+ and npm
- Movement CLI installed (see [Movement Network Docs](https://docs.movementnetwork.xyz/devs/movementcli))
- Git

## Installation

1. **Install dependencies:**

```bash
npm install
```

This will install dependencies for all workspaces (api, frontend, sdk).

2. **Set up environment variables:**

```bash
cd apps/api
cp .env.example .env
# Edit .env with your Movement Network RPC URL
```

## Development

### Start Backend API

```bash
cd apps/api
npm run dev
```

The API will run on http://localhost:3001

### Start Frontend

```bash
cd apps/frontend
npm run dev
```

The frontend will run on http://localhost:3000

### Run Both Together

From the root directory:

```bash
npm run dev
```

## Movement Network Integration

The current implementation includes placeholder functions for Movement Network integration. To complete the integration:

1. **Install Movement Network SDK** (when available) or use Movement CLI
2. **Update `apps/api/src/simulator/transactionSimulator.ts`**:
   - Replace `executeTransaction()` with actual Movement Network transaction simulation
   - Use Movement CLI: `movement transaction simulate --function <function> --args <args>`

3. **Update `apps/api/src/services/contractService.ts`**:
   - Fetch actual contract metadata from Movement Network
   - Parse Move module ABI

4. **Update state capture functions**:
   - Use Movement Network RPC to get account state
   - Query resources and balances

## Project Structure

```
bacuri/
├── apps/
│   ├── api/              # Backend API (Node.js/TypeScript)
│   └── frontend/         # Frontend UI (React/TypeScript)
├── contracts/            # Move smart contracts
├── crates/              # Rust crates (if needed)
└── sdk/
    └── typescript/       # TypeScript SDK
```

## Features Implemented

### Core Features (5)
✅ Dry-Run Transaction Execution
✅ Gas + Error Reporting
✅ State Change Preview
✅ Simple UI for Move Smart Contracts
✅ Move Security Scanner

### Add-On Features (7)
✅ Transaction Explainability Layer
✅ Role/Attacker Simulation Toggle
✅ Before-You-Sign Safety Score
✅ Resource Inventory View
✅ Simulation Replay Timeline
✅ Preset Attack Scenarios
✅ "What Changed?" Summary Card

## Next Steps

1. Integrate with actual Movement Network SDK/CLI
2. Add more sophisticated security checks
3. Enhance UI/UX based on feedback
4. Add unit and integration tests
5. Deploy to production
