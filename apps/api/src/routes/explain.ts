import { Router } from 'express';
import { z } from 'zod';
import { transactionExplainer } from '../explainer/transactionExplainer';

const router = Router();

const explainRequestSchema = z.object({
  transaction: z.object({
    contractAddress: z.string(),
    functionName: z.string(),
    args: z.array(z.any()),
  }),
});

router.post('/', async (req, res) => {
  try {
    const validated = explainRequestSchema.parse(req.body);
    const explanation = await transactionExplainer.explainTransaction(
      validated.transaction
    );
    
    res.json({
      success: true,
      data: explanation,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Invalid request',
        details: error.errors,
      });
    }
    
    console.error('Explanation error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate explanation',
    });
  }
});

export { router as explainRouter };
