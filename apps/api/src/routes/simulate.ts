import { Router } from 'express';
import { z } from 'zod';
import { transactionSimulator } from '../simulator/transactionSimulator';
import { gasReporter } from '../simulator/gasReporter';
import { stateAnalyzer } from '../analyzer/stateAnalyzer';
import { securityScanner } from '../security/securityScanner';
import { roleSimulator } from '../simulator/roleSimulator';
import { safetyScorer } from '../scorer/safetyScorer';
import { transactionExplainer } from '../explainer/transactionExplainer';

const router = Router();

const simulateRequestSchema = z.object({
  contractAddress: z.string(),
  functionName: z.string(),
  args: z.array(z.any()),
  senderAddress: z.string(),
  role: z.enum(['admin', 'user', 'attacker', 'random']).optional(),
});

router.post('/', async (req, res) => {
  try {
    const validated = simulateRequestSchema.parse(req.body);
    
    // Execute dry-run transaction
    const simulationResult = await transactionSimulator.simulate({
      contractAddress: validated.contractAddress,
      functionName: validated.functionName,
      args: validated.args,
      senderAddress: validated.senderAddress,
      role: validated.role || 'user',
    });

    // Get gas and error information
    const gasInfo = await gasReporter.analyze(simulationResult);
    
    // Analyze state changes
    const stateChanges = await stateAnalyzer.analyze(simulationResult);
    
    // Run security scanner
    const securityIssues = await securityScanner.scan(simulationResult);
    
    // Calculate safety score
    const safetyScore = await safetyScorer.calculate({
      gasInfo,
      stateChanges,
      securityIssues,
      errors: simulationResult.errors,
    });
    
    // Generate explanation
    const explanation = await transactionExplainer.explain(simulationResult);

    res.json({
      success: true,
      result: {
        simulation: simulationResult,
        gas: gasInfo,
        stateChanges,
        security: securityIssues,
        safetyScore,
        explanation,
        timeline: simulationResult.timeline,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Invalid request',
        details: error.errors,
      });
    }
    
    console.error('Simulation error:', error);
    res.status(500).json({
      success: false,
      error: 'Simulation failed',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export { router as simulateRouter };
