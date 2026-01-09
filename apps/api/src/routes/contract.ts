import { Router } from 'express';
import { getContractMetadata } from '../services/contractService';

const router = Router();

router.get('/:address', async (req, res) => {
  try {
    const { address } = req.params;
    const metadata = await getContractMetadata(address);
    
    res.json({
      success: true,
      data: metadata,
    });
  } catch (error) {
    console.error('Contract metadata error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch contract metadata',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export { router as contractRouter };
